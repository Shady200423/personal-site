// Captures real screenshots of a live site through the Chrome DevTools Protocol.
// Used by render.mjs: capture([{ url, width, height, dpr, mobile?, fullPage?, out }])
import { spawn } from "node:child_process";
import { writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export async function capture(shots) {
  const proc = spawn(chrome, ["--headless", "--disable-gpu", "--hide-scrollbars", "--remote-debugging-port=0", `--user-data-dir=${mkdtempSync(join(tmpdir(), "cdp-"))}`, "about:blank"]);
  const wsUrl = await new Promise((res, rej) => {
    let buf = "";
    proc.stderr.on("data", (d) => {
      buf += d;
      const m = buf.match(/ws:\/\/[^\s]+/);
      if (m) res(m[0]);
    });
    setTimeout(() => rej(new Error("Chrome did not start")), 15000);
  });
  const ws = new WebSocket(wsUrl);
  await new Promise((r) => ws.addEventListener("open", r));
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.addEventListener("message", (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    } else listeners.forEach((l) => l(msg));
  });
  const send = (method, params = {}, sessionId) =>
    new Promise((res, rej) => {
      const i = ++id;
      pending.set(i, { res, rej });
      ws.send(JSON.stringify({ id: i, method, params, sessionId }));
    });
  const waitFor = (method, sessionId) => new Promise((r) => listeners.push((m) => m.method === method && m.sessionId === sessionId && r(m)));

  for (const s of shots) {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    await send("Page.enable", {}, sessionId);
    await send("Emulation.setDeviceMetricsOverride", { width: s.width, height: s.height, deviceScaleFactor: s.dpr, mobile: !!s.mobile }, sessionId);
    if (s.mobile) {
      await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 }, sessionId);
      await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" }, sessionId);
    }
    const loaded = waitFor("Page.loadEventFired", sessionId);
    await send("Page.navigate", { url: s.url }, sessionId);
    await loaded;
    await send("Runtime.evaluate", { expression: "document.fonts.ready.then(() => new Promise(r => setTimeout(r, 1500)))", awaitPromise: true }, sessionId);
    let clip;
    if (s.fullPage) {
      const { result } = await send("Runtime.evaluate", { expression: "document.documentElement.scrollHeight", returnByValue: true }, sessionId);
      clip = { x: 0, y: 0, width: s.width, height: Math.min(result.value, s.maxHeight ?? 6000), scale: 1 };
    }
    const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: !!s.fullPage, ...(clip && { clip }) }, sessionId);
    writeFileSync(s.out, Buffer.from(data, "base64"));
    const { result: ow } = await send("Runtime.evaluate", { expression: "[document.documentElement.scrollWidth, innerWidth]", returnByValue: true }, sessionId);
    console.log(`${s.out.split("/").pop()} (scrollWidth/innerWidth ${ow.value.join("/")})`);
    await send("Target.closeTarget", { targetId });
  }
  ws.close();
  proc.kill();
}
