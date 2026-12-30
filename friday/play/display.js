// The site's nbsp() from js/shared.js for a classic script: short words and numbers never hang at the end of a line.
const keepShortWords = (() => {
  const short = new Set('в во и а к ко с со о об обо у я на за из то да от до по но не ни для при над под без про что как или a an the of to in on at by for and or as my no i'.split(' '));
  const bind = part => part
    .replace(/(\S+)(\s+)/g, (m, word) => short.has(word.replace(/^[^A-Za-zА-Яа-яЁё]+|[^A-Za-zА-Яа-яЁё]+$/g, '').toLowerCase()) ? word + '\u00A0' : m)
    .replace(/(\d) (?=\p{L})| (?=—)| (?=(?:бы|же|ли)(?!\p{L}))/gu, (m, digit = '') => digit + '\u00A0');
  return text => typeof text === 'string' ? text.split(/(<[^>]*>)/).map((part, i) => i % 2 ? part : bind(part)).join('') : text;
})();

// Called only at the view boundary. The engine and saves use their original keys in both languages.
function englishView(copy) {
  const lines = new Map(Object.entries(copy));
  const read = s => lines.get(s) ?? s;
  const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
  const given = Object.values(PEOPLE).map(p=>p[0]);
  const cases = [...given, ...Object.values(INS), ...Object.values(GEN), ...Object.values(DAT)];
  const rank = RANK.flat();
  const fill = (s, get) => s.replace(/\{(\w+)\}/g, (_, n) => get(n));
  for (const [s, en] of Object.entries(copy)) {
    if (s.includes('{V}') || s.includes('{R}')) {
      for (const name of cases) lines.set(fill(s,()=>name), fill(en,()=>read(name)));
    }
    if (s.includes('{2}') || s.includes('{1}')) {
      for (const r of RANK) lines.set(fill(s,i=>r[i]), fill(en,i=>read(r[i])));
    }
    if (s.includes('«') && s.includes('»')) {
      const plain = s.replace(/[«»]/g,'');
      if (!lines.has(plain)) lines.set(plain,en);
    }
  }
  for (const r of Object.values(VERDICT).flat()) {
    const p = 'Отчёт понравился, но ';
    lines.set(p+lc(r[1]),read(p)+lc(read(r[1])));
  }
  for (const name of cases) {
    for (const phrase of [...Object.values(TIE), ...Object.values(TASTE)]) {
      lines.set(name+': '+lc(phrase)+'.', read(name)+' '+lc(read(phrase))+'.');
    }
    for (const phrase of Object.values(HINT).flat()) {
      lines.set(name+': '+phrase, read(name)+' '+read(phrase));
    }
    for (const phrase of [' берёт ошибку на себя. К тебе вопросов нет.',' на твоей стороне: ошибку никто не заметил.',' это запомнит.',' теперь на твоей стороне: прикроет, если ошибёшься.',' напомнит о нём через 4–8 месяцев.',' доверяет тебе больше.',' больше не на твоей стороне. Остальные тоже слышали.',' больше не на твоей стороне.',' не в обиде.',' это зашло.']) {
      lines.set(name+phrase,read(name)+read(phrase));
    }
    for (const [left,right] of [['Для ',' ты теперь свой человек. Прикроет, если ошибёшься.'],['У вас с ',' роман'],['Вы с ',' каждое утро приходите с одинаковым кофе и по очереди краснеете. У вас роман?'],['Это был бы конец. Но у тебя есть ','.']]) {
      lines.set(left+name+right,read(left)+read(name)+read(right));
    }
  }
  for (const r of rank) {
    const p='Опыт ', tail=' записали в графу «хобби».';
    lines.set(p+r+tail,read(p)+read(r)+read(tail));
  }
  for(const [level,people] of GRADES) {
    const p='Новый грейд: ',size='В подчинении: ',body=people===4?'Появился бюджет. Выше половины решения забирают меньше сил. Кончится, и отдел распустят.':'Прежние задачи теперь даются легче. Зато будут новые.';
    lines.set(p+lc(level),read(p)+read(level));
    if(people)lines.set(size+people+'. '+body,read(size)+people+'. '+read(body));
  }
  const review=Object.keys(copy).find(s=>s.includes('{err}'));
  const [before,after]=review.split('{err}');
  return s => {
    if (typeof s!=='string'||!/[А-Яа-яЁё]/.test(s)) return s;
    if(lines.has(s))return read(s);
    if(s.startsWith(before)&&s.endsWith(after))return fill(read(review),()=>s.slice(before.length,-after.length));
    for (const [prefix,end] of [['Уговор был такой: «','»'],['Здесь помнят твоё «','».']]) {
      if(s.startsWith(prefix)&&s.endsWith(end)){
        const line=read(s.slice(prefix.length,-end.length)).replace(/^“|”$/g,'');
        return read(prefix)+line+(end==='».'&&!/[.!?]$/.test(line)?'.':'')+'”';
      }
    }
    return s;
  };
}
