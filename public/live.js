// The population ticker and the "here right now" count.
// One quiet connection per open page. It closes when the page is hidden.
{
  const $ = id => document.getElementById(id);
  const home = window.SITE.url && new URL(window.SITE.url).host;
  const DIGITS = 6;

  function ticker(n) {
    const s = n == null ? "-".repeat(DIGITS) : String(n).padStart(DIGITS, "0");
    $("pop").setAttribute("aria-label", n == null ? "not known yet" : n.toLocaleString("en-US"));
    while ($("pop").children.length < s.length) {
      const i = document.createElement("i");
      i.append(document.createElement("b"));
      $("pop").prepend(i);
    }
    [...$("pop").children].forEach((i, k) => {
      if (i.textContent === s[k]) return;
      i.firstChild.textContent = s[k];
      i.classList.remove("roll");
      void i.offsetWidth; // restart the roll
      i.classList.add("roll");
    });
  }
  function here(n) {
    $("here").className = n ? "on" : "";
    $("here").textContent = !n ? "Nobody's counting right now" : n === 1 ? "Just you in the yard" : `${n.toLocaleString("en-US")} in the yard now`;
  }

  let id = null, counted = false, ws = null, tries = 0, retry, sleep;
  try { id = localStorage.getItem("yard-id"); counted = localStorage.getItem("yard-counted") === "1"; } catch {}
  if (!id) {
    id = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, "0")).join("");
    try { localStorage.setItem("yard-id", id); } catch {}
  }

  function open() {
    clearTimeout(retry);
    if (ws || document.hidden) return;
    const mine = ws = new WebSocket(`${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/live?id=${id}${counted ? "" : "&new=1"}`);
    mine.onmessage = e => {
      let m; try { m = JSON.parse(e.data); } catch { return; }
      tries = 0;
      if (Number.isFinite(m.pop)) ticker(m.pop);
      if (Number.isFinite(m.here)) here(m.here);
      if (!counted) { counted = true; try { localStorage.setItem("yard-counted", "1"); } catch {} }
    };
    mine.onclose = () => {
      if (ws !== mine) return;
      ws = null;
      if (document.hidden) return;
      here(0);
      // Back off, with some spread so everyone doesn't come back at once. Give up after 6.
      if (tries++ < 6) retry = setTimeout(open, 2 ** tries * 1000 * (0.7 + Math.random() * 0.6));
    };
  }

  // Only on the real site or a local test, so a copy elsewhere never shows a broken counter.
  if (location.host === home || location.hostname === "localhost") {
    $("counts").hidden = false;
    ticker(null);
    $("here").textContent = "Counting heads...";
    setTimeout(open, 1500); // skips most drive-by bots
    document.addEventListener("visibilitychange", () => {
      clearTimeout(sleep);
      if (document.hidden) sleep = setTimeout(() => { const w = ws; ws = null; w?.close(); }, 20000);
      else { tries = 0; open(); }
    });
  }
}
