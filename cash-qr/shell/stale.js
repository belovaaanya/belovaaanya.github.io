// Team aid, ADR-0040: Stale marks and the review list; false for the delivered prototype.
export const SHOW_REVIEW = false;

// Built screens that no longer match their Figma source, ADR-0040: the source changed since the build, or the build has no baseline hash.
export function staleScreens(sources, figma) {
  return Object.fromEntries(Object.entries(sources).flatMap(([id, s]) => {
    if (s.status === "stub") return [];
    if (!s.hash) return [[id, "No baseline"]];
    const now = figma.hashes[s.figma];
    return now && now !== s.hash ? [[id, "Changed in Figma"]] : [];
  }));
}
