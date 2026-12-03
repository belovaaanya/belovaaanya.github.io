// Scenario graph over the manifest: lookup, Next/Back, the parent fork of a branch and the validator.
// Pure module: the shell and check-scenarios.cjs use the same code.
export const DEVICES = ["phone", "atm"];
// How a step's phone screen comes in and, on Back, goes; without `enter` it is pushed from the right (ADR-0046).
export const ENTERS = ["up", "fade", "none"];

export function createModel(manifest) {
  const byId = new Map(manifest.scenarios.map(s => [s.id, s]));
  const parents = new Map();
  for (const s of manifest.scenarios)
    for (const step of s.steps || [])
      for (const fork of step.forks || [])
        if (!parents.has(fork.to)) parents.set(fork.to, { scenario: s.id, step: step.id });

  const scenario = id => byId.get(id);
  const step = (sid, stepId) => scenario(sid)?.steps.find(st => st.id === stepId);
  const parentOf = sid => parents.get(sid) || null;

  function phaseOf(sid, stepId, seen = new Set()) {
    const st = step(sid, stepId);
    if (st?.phase) return st.phase;
    const p = parentOf(sid);
    if (!p || seen.has(sid)) return null;
    seen.add(sid);
    return phaseOf(p.scenario, p.step, seen);
  }

  function next(sid, stepId) {
    const s = scenario(sid);
    const i = s.steps.findIndex(st => st.id === stepId);
    if (i < s.steps.length - 1) return { scenario: sid, step: s.steps[i + 1].id };
    return s.rejoin ? { ...s.rejoin } : null;
  }

  function back(sid, stepId) {
    const s = scenario(sid);
    const i = s.steps.findIndex(st => st.id === stepId);
    return i > 0 ? { scenario: sid, step: s.steps[i - 1].id } : parentOf(sid);
  }

  // Steps left to the end of the journey along Next; a rejoin costs nothing, the branch stands where it comes back (ADR-0070).
  function remaining(sid, stepId) {
    const s = scenario(sid);
    const left = s.steps.length - 1 - s.steps.findIndex(st => st.id === stepId);
    return s.rejoin ? left + remaining(s.rejoin.scenario, s.rejoin.step) : left;
  }

  const endScenario = sid => { const s = scenario(sid); return s.rejoin ? endScenario(s.rejoin.scenario) : sid; };

  // How far the screen stands along the whole journey, 0..1. A branch that ends the story elsewhere (cancel, refund) holds the value of the step it left from.
  function progress(sid, stepId, seen = new Set()) {
    if (endScenario(sid) !== manifest.start) {
      const p = parentOf(sid);
      if (!p || seen.has(sid)) return 0;
      seen.add(sid);
      return progress(p.scenario, p.step, seen);
    }
    const total = remaining(manifest.start, scenario(manifest.start).steps[0].id);
    return total ? Math.min(1, Math.max(0, 1 - remaining(sid, stepId) / total)) : 1;
  }

  const first = sid => ({ scenario: sid, step: scenario(sid).steps[0].id });

  // Index on the start scenario where the story stands: a branch step stands at the fork that leads into it.
  function storyIndex(sid, stepId, seen = new Set()) {
    if (sid === manifest.start) return scenario(sid).steps.findIndex(st => st.id === stepId);
    const p = parentOf(sid);
    if (!p || seen.has(sid)) return -1;
    seen.add(sid);
    return storyIndex(p.scenario, p.step, seen);
  }

  // Devices on the stage: the step's own screens, plus the ATM on its idle screen where the step has none (manifest.atm, ADR-0058).
  function devicesAt(sid, stepId) {
    const st = step(sid, stepId);
    const list = DEVICES.filter(d => st.screens[d]).map(device => ({ device, screenId: st.screens[device], idle: false }));
    if (manifest.atm && !st.screens.atm) list.push({ device: "atm", screenId: manifest.atm.idle, idle: true });
    return list;
  }

  // Steps the flow passes from the start to this one: the parent's path to the fork, then the branch's own steps (a map jump replays them, ADR-0055).
  function pathTo(sid, stepId, seen = new Set()) {
    const s = scenario(sid);
    const own = s.steps.slice(0, s.steps.findIndex(st => st.id === stepId) + 1).map(st => ({ scenario: sid, step: st.id }));
    const p = parentOf(sid);
    if (!p || seen.has(sid)) return own;
    seen.add(sid);
    return [...pathTo(p.scenario, p.step, seen), ...own];
  }

  // The app with the step's main action: `act`, or the one device with a screen of its own.
  const actor = (sid, stepId) => step(sid, stepId).act || devicesAt(sid, stepId).find(d => !d.idle)?.device;

  // Where a domain event leads from a step: `done` goes on in the flow, a fork's `on` enters its branch, the step's `on` names a step; the other app leads only by its `by` edges.
  function edge(sid, stepId, event, device) {
    const st = step(sid, stepId);
    if (device && device !== actor(sid, stepId)) {
      const [to, at] = st?.by?.[device]?.[event]?.split("/") || [];
      return to ? { scenario: to, step: at } : null;
    }
    if (st?.done === event) return next(sid, stepId);
    const f = (st?.forks || []).find(fork => fork.on === event);
    if (f) return first(f.to);
    const [to, at] = st?.on?.[event]?.split("/") || [];
    return to ? { scenario: to, step: at } : null;
  }

  // Steps of a scenario from its first step to its end or rejoin, as Next plays them.
  function walk(sid) {
    const s = scenario(sid);
    return { steps: s.steps.map(st => st.id), exit: s.rejoin ? { rejoin: { ...s.rejoin } } : { end: s.end } };
  }

  // Ways to start a withdrawal (ADR-0060): the start step, then the forks from it that carry an `entry` line, each opening its own first step.
  function entries() {
    const home = first(manifest.start), st = step(home.scenario, home.step);
    return [{ at: home, title: st.title, line: st.entry },
      ...(st.forks || []).filter(f => f.entry).map(f => ({ at: first(f.to), title: f.label, line: f.entry, branch: f.to }))];
  }

  return { manifest, scenario, step, parentOf, progress, phaseOf, next, back, first, actor, edge, walk, storyIndex, devicesAt, pathTo, entries, start: manifest.start };
}

// Returns a list of problems; empty means the manifest is playable. screenIds — known screen modules, null to skip.
export function validate(manifest, screenIds = null) {
  const errors = [];
  const err = msg => errors.push(msg);
  const scenarios = manifest.scenarios || [];
  const byId = new Map();
  const ID = /^[A-Za-z0-9_-]+$/;
  for (const s of scenarios) {
    if (!ID.test(s.id)) err(`scenario id "${s.id}": letters, digits, - and _ only, it goes into the URL`);
    if (byId.has(s.id)) err(`duplicate scenario id "${s.id}"`);
    byId.set(s.id, s);
  }
  const phases = new Set((manifest.phases || []).map(p => p.id));
  const known = screenIds && new Set(screenIds);
  const hasStep = (sid, stepId) => !!byId.get(sid)?.steps?.some(st => st.id === stepId);
  const enteredFrom = new Map();

  if (!byId.has(manifest.start)) err(`start scenario "${manifest.start}" does not exist`);

  for (const s of scenarios) {
    const where = `scenario "${s.id}"`;
    if (!s.title) err(`${where}: no title`);
    if (!Array.isArray(s.steps) || !s.steps.length) { err(`${where}: no steps`); continue; }
    if (!!s.end === !!s.rejoin) err(`${where}: needs exactly one of end or rejoin`);
    if (s.rejoin && !hasStep(s.rejoin.scenario, s.rejoin.step))
      err(`${where}: rejoin to dangling step "${s.rejoin.scenario}/${s.rejoin.step}"`);
    if (s.id === manifest.start && s.rejoin) err(`${where}: the start scenario must end, not rejoin`);
    const ids = new Set();
    for (const st of s.steps) {
      const at = `step "${s.id}/${st.id}"`;
      if (!ID.test(st.id)) err(`${at}: letters, digits, - and _ only, it goes into the URL`);
      if (ids.has(st.id)) err(`${at}: duplicate step id`);
      ids.add(st.id);
      if (!st.title) err(`${at}: no title`);
      if (!st.note) err(`${at}: no narrator note`);
      if (st.phase ? !phases.has(st.phase) : s.id === manifest.start) err(`${at}: unknown phase "${st.phase}"`);
      const devices = Object.keys(st.screens || {});
      if (!devices.length) err(`${at}: no screens`);
      for (const d of devices) {
        if (!DEVICES.includes(d)) err(`${at}: unknown device "${d}"`);
        if (known && !known.has(st.screens[d])) err(`${at}: dangling screen id "${st.screens[d]}"`);
      }
      if (st.act && !devices.includes(st.act)) err(`${at}: act device "${st.act}" shows no screen`);
      if ("enter" in st && !ENTERS.includes(st.enter)) err(`${at}: enter "${st.enter}" is not one of ${ENTERS.join(", ")}`);
      if ("enter" in st && !st.screens?.phone) err(`${at}: enter without a phone screen, the ATM always fades`);
      if ("given" in st && (typeof st.given !== "object" || !st.given || Array.isArray(st.given))) err(`${at}: given must be an object of ctx.state values`);
      // A domain event leads one way from a step (ADR-0055): the step's `done`, a fork's `on` or a key of the step's `on`.
      const events = [st.done, ...(st.forks || []).map(f => f.on), ...Object.keys(st.on || {})].filter(e => e !== undefined);
      if ("ok" in st && (typeof st.ok !== "string" || !st.ok || st.done === undefined)) err(`${at}: ok is the label of a chip that says the step's done event, so it needs a label and a done`);
      for (const e of events) if (typeof e !== "string" || !e) err(`${at}: event ${JSON.stringify(e)} is not a name`);
      for (const e of new Set(events)) if (events.filter(x => x === e).length > 1) err(`${at}: event "${e}" leads two ways`);
      if (st.done !== undefined && st === s.steps.at(-1) && s.end) err(`${at}: done "${st.done}" at the end of the scenario leads nowhere`);
      for (const [e, target] of Object.entries(st.on || {})) {
        const [to, step, extra] = String(target).split("/");
        if (extra !== undefined || !hasStep(to, step)) err(`${at}: on "${e}" to dangling step "${target}"`);
      }
      // `by`: events of the app that doesn't act on the step, as the idle ATM starting a scan (ADR-0055).
      for (const [device, edges] of Object.entries(st.by || {})) {
        if (!DEVICES.includes(device)) { err(`${at}: by "${device}" is not a device`); continue; }
        for (const [e, target] of Object.entries(edges || {})) {
          const [to, step, extra] = String(target).split("/");
          if (!e) err(`${at}: by ${device}: an event with no name`);
          if (extra !== undefined || !hasStep(to, step)) err(`${at}: by ${device} "${e}" to dangling step "${target}"`);
        }
      }
      for (const f of st.forks || []) {
        if (!f.label) err(`${at}: fork without label`);
        if (enteredFrom.has(f.to)) err(`${at}: second fork into "${f.to}", already entered from "${enteredFrom.get(f.to)}": one fork per branch`);
        else enteredFrom.set(f.to, `${s.id}/${st.id}`);
        if (!byId.has(f.to)) err(`${at}: fork to dangling scenario "${f.to}"`);
        else if (f.to === manifest.start || f.to === s.id) err(`${at}: fork to "${f.to}" loops back`);
      }
    }
  }
  // The start picker lists the start step and every way in from it: a hidden fork there is reachable only through it.
  const home = byId.get(manifest.start)?.steps?.[0];
  for (const s of scenarios) for (const st of s.steps || []) {
    const at = `step "${s.id}/${st.id}"`;
    if ("entry" in st && st !== home) err(`${at}: entry on a step that is not the start`);
    for (const f of st.forks || []) if ("entry" in f && st !== home) err(`${at}: fork "${f.label}" is an entry but leaves no start step`);
  }
  if (home) {
    const line = v => typeof v === "string" && v.trim();
    if ((home.forks || []).some(f => "entry" in f) && !line(home.entry)) err(`step "${manifest.start}/${home.id}": the start step has entries but no entry line of its own`);
    for (const f of home.forks || []) {
      if ("entry" in f && !line(f.entry)) err(`step "${manifest.start}/${home.id}": entry "${f.label}" has no line`);
      if (f.hidden && !("entry" in f)) err(`step "${manifest.start}/${home.id}": hidden fork "${f.label}" is not an entry, nothing opens it`);
    }
  }
  const atm = manifest.atm;
  if (atm && known && !known.has(atm.idle)) err(`atm.idle: dangling screen id "${atm.idle}"`);
  for (const [screen, target] of Object.entries(atm?.beside || {})) {
    const [to, step, extra] = String(target).split("/");
    if (known && !known.has(screen)) err(`atm.beside: dangling screen id "${screen}"`);
    if (extra !== undefined || !hasStep(to, step)) err(`atm.beside "${screen}" to dangling step "${target}"`);
    else if (byId.get(to).steps.find(st => st.id === step).screens.atm !== screen) err(`atm.beside "${screen}": step "${target}" shows another ATM screen`);
  }
  const order = (manifest.phases || []).map(p => p.id);
  const startSteps = byId.get(manifest.start)?.steps || [];
  for (let i = 1; i < startSteps.length; i++)
    if (order.indexOf(startSteps[i].phase) < order.indexOf(startSteps[i - 1].phase))
      err(`step "${manifest.start}/${startSteps[i].id}": phase "${startSteps[i].phase}" comes before "${startSteps[i - 1].phase}" of the step above`);
  if (errors.length) return errors;

  const reached = new Set([manifest.start]);
  const queue = [manifest.start];
  while (queue.length) {
    const s = byId.get(queue.shift());
    const targets = s.steps.flatMap(st => (st.forks || []).map(f => f.to));
    for (const t of targets) if (!reached.has(t)) { reached.add(t); queue.push(t); }
  }
  for (const s of scenarios) if (!reached.has(s.id)) err(`scenario "${s.id}": unreachable branch, no fork leads to it`);

  for (const s of scenarios) {
    const seen = new Set();
    let cur = s;
    while (cur && !cur.end) {
      if (seen.has(cur.id)) { err(`scenario "${s.id}": branch with no end, rejoins loop through "${cur.id}"`); break; }
      seen.add(cur.id);
      cur = byId.get(cur.rejoin.scenario);
    }
  }
  return errors;
}
