// Finds the best joke for whatever was typed. No server, no AI, just matching.
window.Translator = (() => {
  const STOP = new Set("a an and are as at be been but by do does for from get gets got had has have he her his how i if im in into is it its ive just me my no not of on one or our out really she should so some that thats the their them then there they this to too up us was we were what when who why will with would you your youre need needs want wants think about all can cant dont more".split(" "));
  const flip = d => (d === "lib" ? "con" : "lib");
  const words = s => s.toLowerCase().replace(/['’]/g, "").match(/[a-z0-9]+/g) || [];
  const stem = w => w.length > 4 ? w.replace(/(ies|ing|ed|es|s|y|e)$/, "") : w.replace(/s$/, "");
  const keys = s => [...new Set(words(s).filter(w => !STOP.has(w)).map(stem))];
  const plain = s => words(s).join(" ");

  const all = window.PHRASES.flatMap(t => t.pairs.map(p => ({ ...p, topic: t.topic })));
  const index = {};
  for (const d of ["lib", "con"]) {
    const docs = all.map(p => ({ p, say: new Set(keys(p[d])), tag: new Set(keys(p.tags || "")) }));
    const seen = {};
    docs.forEach(x => new Set([...x.say, ...x.tag]).forEach(k => (seen[k] = (seen[k] || 0) + 1)));
    index[d] = { docs, weight: k => (seen[k] ? Math.log(1 + all.length / seen[k]) : 2) };
  }

  // Score 0 to 1: how much of what was typed does this phrase cover?
  function best(text, d) {
    const exact = all.find(p => plain(p[d]) === plain(text));
    if (exact) return { p: exact, score: 1, exact: true };
    const q = keys(text), { docs, weight } = index[d];
    const total = q.reduce((n, k) => n + weight(k), 0);
    let top = { score: 0 };
    if (!total) return top;
    for (const { p, say, tag } of docs) {
      const hit = q.reduce((n, k) => n + (say.has(k) ? weight(k) : tag.has(k) ? weight(k) * 0.8 : 0), 0);
      if (hit / total > top.score) top = { p, score: hit / total };
    }
    return top;
  }

  function swapWords(text, d) {
    const [a, b] = d === "lib" ? [0, 1] : [1, 0];
    const map = new Map(window.WORDS.map(w => [w[a].toLowerCase(), w[b]]));
    const list = [...map.keys()].sort((x, y) => y.length - x.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    let n = 0;
    const out = text.replace(/’/g, "'").replace(new RegExp(`(?<![\\w'])(${list.join("|")})(?![\\w])`, "gi"), (m, _, at) => {
      n++;
      const to = map.get(m.toLowerCase());
      return at === 0 ? to[0].toUpperCase() + to.slice(1) : to;
    });
    return n ? out : null;
  }

  // kind: "exact" | "close" | "words" | "shrug" | "wrong-side"
  function translate(text, from) {
    const to = flip(from), here = best(text, from), there = best(text, to);
    if (here.exact) return { kind: "exact", pair: here.p, text: here.p[to] };
    if (there.exact) return { kind: "wrong-side", pair: there.p, text: there.p[to] };
    if (here.score >= 0.45) return { kind: "close", pair: here.p, text: here.p[to] };
    const swapped = swapWords(text, from);
    if (swapped) return { kind: "words", text: swapped };
    const s = window.SHRUGS[to];
    return { kind: "shrug", text: s[text.length % s.length] };
  }
  return { all, translate, flip };
})();
