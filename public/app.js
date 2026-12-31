{
  const $ = id => document.getElementById(id);
  const { all, translate, flip } = window.Translator;
  const NAMES = { lib: "Liberal", con: "Conservative" };
  const KEY = "translator-draft";
  let from = Math.random() < 0.5 ? "lib" : "con", keepSide = false, typed = false, result = null, topic = window.PHRASES[0].topic, deck = [];

  document.title = window.SITE.name;
  $("name").textContent = window.SITE.name;

  // Longer lines get smaller letters so the sign never overflows.
  const fit = (el, s) => {
    const wide = innerWidth > 680;
    const steps = wide ? [[45, 34], [75, 31], [110, 27], [999, 23]] : [[45, 28], [75, 25], [110, 22], [999, 19]];
    el.style.setProperty("--fit", steps.find(x => s.length <= x[0])[1] + "px");
    if (el.tagName === "TEXTAREA") { el.style.minHeight = ""; el.style.minHeight = el.scrollHeight + "px"; }
  };

  function draw() {
    const text = $("text").value, to = flip(from);
    result = text.trim() ? translate(text.trim(), from) : null;
    document.querySelector("header").classList.toggle("swapped", from === "con");
    $("from").className = "box " + from;
    $("to").className = "box " + to;
    $("from-name").className = "lang " + from;
    $("to-name").className = "lang " + to;
    $("from-name").textContent = NAMES[from];
    $("tagline").textContent = window.SITE.tagline.replace("{from}", NAMES[from].toLowerCase()).replace("{to}", NAMES[to].toLowerCase());
    $("to-name").textContent = NAMES[to];
    $("out").textContent = result ? result.text : "";
    const notes = { exact: "", close: "Closest phrase we know", words: "Word for word, sorry", shrug: "We don't speak that one yet", "wrong-side": `That's already ${NAMES[to]}.` };
    $("note").textContent = result ? notes[result.kind] : "";
    $("flip").hidden = result?.kind !== "wrong-side";
    $("meant").textContent = result?.pair?.both || (result ? "Hard to say. Try one from the list below." : "Nobody's said anything yet.");
    $("copy").disabled = !result || result.kind === "wrong-side";
    $("clear").hidden = !text;
    document.querySelectorAll(".say").forEach(b => (b.disabled = !result));
    $("count").textContent = text.length > 120 ? `${text.length} of 160` : "";
    fit($("text"), text); fit($("out"), $("out").textContent);
    book();
    // Once a shared joke has been opened, clear its link so a reload starts fresh.
    if (location.hash) try { history.replaceState(null, "", location.pathname + location.search); } catch {}
    try { sessionStorage.setItem(KEY, JSON.stringify(typed ? { text, from } : {})); } catch {}
  }

  function book() {
    document.querySelector(".book").className = "book " + from;
    $("book-title").textContent = `Useful phrases in ${NAMES[from]}`;
    $("topics").replaceChildren(...window.PHRASES.map(t => {
      const b = document.createElement("button");
      b.textContent = t.topic;
      b.setAttribute("aria-pressed", t.topic === topic);
      b.onclick = () => { topic = t.topic; book(); [...$("topics").children].find(x => x.textContent === topic).focus(); };
      return b;
    }));
    $("list").replaceChildren(...all.filter(p => p.topic === topic).map(p => {
      const li = document.createElement("li"), b = document.createElement("button");
      b.textContent = p[from];
      if (result?.pair?.id === p.id) b.setAttribute("aria-current", "true");
      b.onclick = () => {
        show(p, from);
        document.querySelector(".machine").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
        $("another").focus({ preventScroll: true }); // not the text box, so phones keep the keyboard down
      };
      li.append(b);
      return li;
    }));
  }

  // Links look like #landlord-boat (starts Liberal) or #landlord-boat-r (starts Conservative).
  function show(p, side) {
    from = side; topic = p.topic; $("text").value = p[side];
    typed = false;
    draw();
  }
  function fromLink() {
    const h = location.hash.slice(1), p = all.find(x => h === x.id || h === x.id + "-r");
    if (p) show(p, h === p.id ? "lib" : "con");
    return !!p;
  }

  let wait;
  $("text").oninput = () => { typed = true; clearTimeout(wait); fit($("text"), $("text").value); wait = setTimeout(draw, 200); };
  $("text").onkeydown = e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); clearTimeout(wait); draw(); $("text").blur(); } };
  $("clear").onclick = () => { $("text").value = ""; draw(); $("text").focus(); };
  const swap = () => {
    clearTimeout(wait);
    const old = $("text").value;
    if (result?.pair && result.kind !== "wrong-side") return show(result.pair, flip(from));
    from = flip(from);
    if (result && result.kind === "words") $("text").value = result.text;
    else $("text").value = old;
    draw();
  };
  $("swap").onclick = () => { keepSide = true; swap(); };
  $("flip").onclick = () => { swap(); $("text").focus(); };
  $("another").onclick = () => {
    if (!deck.length) deck = all.filter(p => p.id !== result?.pair?.id).sort(() => Math.random() - 0.5);
    // Take turns, unless they used Swap to pick a side.
    show(deck.pop(), keepSide ? from : flip(from));
  };
  $("copy").onclick = async () => {
    const lines = [`${NAMES[from]}: "${$("text").value.trim()}"`, `${NAMES[flip(from)]}: "${result.text}"`];
    if (result.pair) lines.push(`What you both meant: ${result.pair.both}`);
    if (window.SITE.url) lines.push(window.SITE.url + (result.pair ? "#" + result.pair.id + (from === "con" ? "-r" : "") : ""));
    let ok = true;
    try { await navigator.clipboard.writeText(lines.join("\n")); } catch { ok = false; }
    $("copy").textContent = ok ? "Copied" : "Copying is blocked here";
    setTimeout(() => ($("copy").textContent = "Copy this one"), 1800);
  };

  document.querySelectorAll(".say").forEach(b => {
    if (!("speechSynthesis" in window)) return (b.hidden = true);
    b.onclick = () => {
      const side = b.dataset.side === "from" ? from : flip(from);
      const u = new SpeechSynthesisUtterance(b.dataset.side === "from" ? $("text").value : $("out").textContent);
      u.lang = "en-US"; u.rate = side === "con" ? 0.85 : 1.08; u.pitch = side === "con" ? 0.7 : 1.15;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    };
  });

  addEventListener("hashchange", fromLink);
  addEventListener("resize", () => { fit($("text"), $("text").value); fit($("out"), $("out").textContent); });
  let saved = null;
  try { saved = JSON.parse(sessionStorage.getItem(KEY)); } catch {}
  if (!fromLink()) {
    if (saved?.text) { from = saved.from === "con" ? "con" : "lib"; typed = true; $("text").value = saved.text; draw(); }
    else show(all[Math.floor(Math.random() * all.length)], from); // coin flip for who goes first
  }
}
