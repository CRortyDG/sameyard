// Runs only for /live. Everything else is a plain file from public/.
import { DurableObject } from "cloudflare:workers";

const MAX_OPEN = 8000;      // connections in total
const MAX_PER_ADDRESS = 40; // roomy, because a campus or a phone carrier can share one address
const MAX_NEW_PER_DAY = 200; // new residents per address per day

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== "/live") return new Response("Not found", { status: 404 });
    if (req.headers.get("Upgrade") !== "websocket") return new Response("Expected a websocket", { status: 426 });
    let origin = "";
    try { origin = new URL(req.headers.get("Origin")).host; } catch {}
    if (origin !== url.host) return new Response("Wrong origin", { status: 403 });
    return env.YARD.get(env.YARD.idFromName("yard")).fetch(req);
  },
};

export class Yard extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec("CREATE TABLE IF NOT EXISTS facts (k TEXT PRIMARY KEY, v)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS joins (who TEXT PRIMARY KEY, n INTEGER)");
  }
  fact(k) { return this.sql.exec("SELECT v FROM facts WHERE k = ?", k).toArray()[0]?.v; }
  setFact(k, v) { this.sql.exec("INSERT OR REPLACE INTO facts VALUES (?, ?)", k, v); }

  // Addresses are never stored. We keep a scrambled code, and both the codes and
  // the key that scrambles them are thrown away every day.
  async who(req) {
    const day = new Date().toISOString().slice(0, 10);
    if (this.fact("day") !== day) {
      this.sql.exec("DELETE FROM joins");
      this.setFact("day", day);
      this.setFact("salt", crypto.randomUUID());
    }
    let ip = req.headers.get("CF-Connecting-IP") || "local";
    if (ip.includes(":")) ip = ip.split(":").slice(0, 4).join(":"); // one home is one IPv6 block
    const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(this.fact("salt") + ip));
    return [...new Uint8Array(hash).slice(0, 10)].map(b => b.toString(16).padStart(2, "0")).join("");
  }

  async fetch(req) {
    const q = new URL(req.url).searchParams, id = q.get("id") || "";
    if (!/^[a-f0-9]{16}$/.test(id)) return new Response("Bad id", { status: 400 });
    const who = await this.who(req);
    if (this.ctx.getWebSockets().length >= MAX_OPEN || this.ctx.getWebSockets("a:" + who).length >= MAX_PER_ADDRESS)
      return new Response("The yard is full", { status: 503 });

    if (q.get("new") === "1") {
      const n = this.sql.exec("SELECT n FROM joins WHERE who = ?", who).toArray()[0]?.n || 0;
      if (n < MAX_NEW_PER_DAY) {
        this.sql.exec("INSERT OR REPLACE INTO joins VALUES (?, ?)", who, n + 1);
        this.setFact("pop", (this.fact("pop") || 0) + 1);
      }
    }
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server, ["a:" + who]); // lets the object sleep while people read
    server.serializeAttachment(id);
    server.send(this.news());
    this.tellEveryone();
    return new Response(null, { status: 101, webSocket: client });
  }

  news() {
    // Two tabs in one browser are still one person.
    const people = new Set();
    for (const s of this.ctx.getWebSockets()) if (s.readyState === 1) people.add(s.deserializeAttachment());
    return JSON.stringify({ pop: this.fact("pop") || 0, here: people.size });
  }
  // Arrivals are bunched up, so a crowd costs one message each instead of thousands.
  tellEveryone() {
    if (this.timer) return;
    const wait = Math.min(1000 + this.ctx.getWebSockets().length * 5, 15000);
    this.timer = setTimeout(() => {
      this.timer = null;
      const msg = this.news();
      if (msg === this.last) return;
      this.last = msg;
      for (const s of this.ctx.getWebSockets()) try { s.send(msg); } catch {}
    }, wait);
  }
  webSocketMessage(ws) { ws.close(1008, "This yard only listens"); }
  webSocketClose(ws) { try { ws.close(); } catch {} this.tellEveryone(); }
  webSocketError() { this.tellEveryone(); }
}
