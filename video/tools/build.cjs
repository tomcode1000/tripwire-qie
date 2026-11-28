// Builds compositions/s01..s11.html and index.html for the Tripwire demo video.
// Scene lengths follow the narration: vo/durations.json (from tools/tts.cjs), else an estimate.
// Usage: node tools/build.cjs
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const lines = JSON.parse(fs.readFileSync(path.join(root, "vo", "lines.json"), "utf8"));
const durFile = path.join(root, "vo", "durations.json");
const vo = fs.existsSync(durFile) ? JSON.parse(fs.readFileSync(durFile, "utf8")) : {};

const LEAD = 0.45; // narration starts this long after the scene
const TAIL = { s01: 0.9, s06: 0.8, s09: 0.8, s11: 2.6 };
const est = (t) => Math.round((t.split(/\s+/).length / 2.55 + 0.4) * 100) / 100;
const scenes = lines.map((l) => {
  const v = vo[l.id] ?? est(l.text);
  return { id: l.id, vo: v, hasVo: vo[l.id] != null, dur: Math.round((LEAD + v + (TAIL[l.id] ?? 0.55)) * 100) / 100 };
});

// ---------------------------------------------------------------- shared style
const BASE = `
@font-face { font-family: "Newsreader"; src: url("assets/fonts/newsreader-latin-500-normal.woff2") format("woff2"); font-weight: 500; font-style: normal; }
@font-face { font-family: "Newsreader"; src: url("assets/fonts/newsreader-latin-500-italic.woff2") format("woff2"); font-weight: 500; font-style: italic; }
@font-face { font-family: "Newsreader"; src: url("assets/fonts/newsreader-latin-400-normal.woff2") format("woff2"); font-weight: 400; font-style: normal; }
#root { position: absolute; inset: 0; overflow: hidden; background: #F4F3EF; color: #1B1A1F; font-family: "Inter", sans-serif; }
.serif { font-family: "Newsreader", serif; font-weight: 500; letter-spacing: -0.025em; line-height: 1.02; }
.serif em { font-style: italic; }
.mono { font-family: "JetBrains Mono", monospace; }
.label { font: 500 28px "JetBrains Mono", monospace; letter-spacing: 0.09em; text-transform: uppercase; color: #5F5C66; }
.cap { position: absolute; left: 130px; bottom: 104px; right: 130px; }
.cap .label { display: block; margin-bottom: 14px; }
.cap .line { font-size: 64px; max-width: 1500px; }
.card { position: absolute; background: #fff; border: 1px solid #E2E0D9; border-radius: 14px; }
.term { position: absolute; background: #141318; color: #E9E7EE; border-radius: 14px; font: 500 28px/1.75 "JetBrains Mono", monospace; padding: 30px 38px; box-shadow: 0 30px 80px -30px rgba(0,0,0,.35); }
.term .bar { display: flex; gap: 10px; margin: -8px 0 18px; }
.term .bar i { width: 14px; height: 14px; border-radius: 50%; background: #3B3A42; display: block; }
.term .p { color: #8D87FF; }
.term .ok { color: #4CC488; }
.term .bad { color: #F07A6F; }
.term .dim { color: #8A8791; }
.ln { opacity: 0; white-space: pre; }
.red { color: #B3261E; } .green { color: #17754A; } .indigo { color: #3D36C9; }
.rule { height: 1px; background: #1B1A1F; }
`;

const scene = (id, dur, css, html, js) => `<template>
  <style>${BASE}${css}</style>
  <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080" data-start="0" data-duration="${dur}">
${html}
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    const D = ${dur};
    const inn = (sel, at, extra = {}) => tl.fromTo(sel, { opacity: 0, y: 26, filter: "blur(6px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.6, ease: "expo.out", ...extra }, at);
    const show = (sel, at) => tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at);
    const out = (sel, at) => tl.to(sel, { opacity: 0, filter: "blur(6px)", duration: 0.3, ease: "power3.in" }, at);
${js}
    if (${id !== "s11"}) tl.to('#root > [id^="${id}-"], #root > .cap', { opacity: 0, filter: "blur(8px)", duration: 0.32, ease: "power3.in" }, D - 0.34);
    window.__timelines["${id}"] = tl;
  </script>
</template>
`;

const S = {};
const t = (id, f) => Math.round(f * scenes.find((s) => s.id === id).dur * 100) / 100;

// 01 · cold open ---------------------------------------------------------------
S.s01 = (d) =>
  scene("s01", d, `
#root { background: #0F0E12; color: #EFEDF3; }
#s01-tag { position: absolute; left: 130px; top: 96px; font: 500 28px "JetBrains Mono"; letter-spacing: .08em; color: #8A8791; text-transform: uppercase; }
#s01-term { left: 130px; top: 190px; width: 1180px; }
#s01-key { background: rgba(240,122,111,.16); color: #F07A6F; border-radius: 6px; padding: 0 8px; margin-left: -8px; }
#s01-timer { position: absolute; right: 150px; top: 200px; text-align: right; }
#s01-clock { font: 500 150px/1 "JetBrains Mono"; color: #EFEDF3; letter-spacing: -0.04em; }
#s01-under { font: 500 26px "JetBrains Mono"; color: #7A7782; letter-spacing: .08em; text-transform: uppercase; margin-top: 14px; }
#s01-row { left: 130px; right: 150px; bottom: 120px; background: #1A1418; border: 1px solid #5B2420; padding: 30px 38px; display: flex; justify-content: space-between; align-items: center; font: 500 30px "JetBrains Mono"; color: #F07A6F; border-radius: 14px; }
#s01-row b { font-family: "Newsreader", serif; font-size: 56px; font-weight: 500; letter-spacing: -0.02em; }
`, `
    <div id="s01-tag">Reenactment · based on a real case</div>
    <div class="term" id="s01-term"><div class="bar"><i></i><i></i><i></i></div>
      <div class="ln" id="s01-l1" style="opacity:1"><span class="p">$</span> git add .</div>
      <div class="ln" id="s01-l2"><span class="p">$</span> git commit -m "quick fix"</div>
      <div class="ln dim" id="s01-l3">  1 file changed · .env</div>
      <div class="ln" id="s01-l4"><span id="s01-key">+ PRIVATE_KEY=0x8f3a91c2d07b…e41d</span></div>
      <div class="ln" id="s01-l5"><span class="p">$</span> git push origin main</div>
      <div class="ln dim" id="s01-l6">  To github.com/you/app.git   main → main</div>
    </div>
    <div id="s01-timer"><div id="s01-clock">00:00</div><div id="s01-under">under 100 seconds</div></div>
    <div class="card" id="s01-row"><span>Transfer · entire balance · to 0x7f3e…c901</span><b>Wallet empty</b></div>
`, `
    tl.set("#s01-tag, #s01-term", { opacity: 1 }, 0);
    ["#s01-l1","#s01-l2","#s01-l3","#s01-l4","#s01-l5","#s01-l6"].forEach((s, i) => show(s, 0.5 + i * 0.42));
    tl.fromTo("#s01-key", { backgroundColor: "rgba(240,122,111,0)" }, { backgroundColor: "rgba(240,122,111,.22)", duration: 0.3 }, 1.8);
    inn("#s01-timer", 3.0);
    const c = { v: 0 };
    tl.fromTo(c, { v: 0 }, { v: 98, duration: ${t("s01", 0.62) - 3.2}, ease: "power1.in", onUpdate: () => {
      const s = Math.round(c.v); document.querySelector("#s01-clock").textContent = "0" + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); } }, 3.2);
    inn("#s01-row", ${t("s01", 0.64)}, { duration: 0.45 });
    tl.fromTo("#s01-term", { opacity: 1 }, { opacity: 0.35, duration: 0.4 }, ${t("s01", 0.64)});
`);

// 02 · the answer -------------------------------------------------------------
S.s02 = (d) =>
  scene("s02", d, `
#s02-wrap { position: absolute; inset: 0; }
#s02-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 62% 50%; }
#s02-fade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(244,243,239,.97) 0%, rgba(244,243,239,.88) 32%, rgba(244,243,239,.35) 55%, rgba(244,243,239,0) 72%); }
#s02-name { position: absolute; left: 130px; top: 250px; font-size: 220px; }
#s02-sub { position: absolute; left: 136px; top: 500px; font-size: 64px; color: #36343B; }
#s02-sub em { color: #1B1A1F; }
#s02-parts { position: absolute; left: 136px; top: 660px; display: flex; gap: 56px; }
#s02-parts { align-items: center; gap: 0; }
#s02-parts div { font: 500 34px "JetBrains Mono"; letter-spacing: .1em; padding-bottom: 14px; border-bottom: 2px solid #1B1A1F; opacity: 0; }
#s02-parts i { display: block; width: 90px; height: 2px; margin: 0 22px; background: #3D36C9; transform-origin: left center; transform: scaleX(0); }
#s02-parts span { color: #3D36C9; margin-right: 14px; }
`, `
    <div id="s02-wrap"><img id="s02-img" src="assets/img/hero-light.jpg" alt=""></div>
    <div id="s02-fade"></div>
    <div class="serif" id="s02-name">Tripwire</div>
    <div class="serif" id="s02-sub">The theft-alarm layer <em>for QIE.</em></div>
    <div id="s02-parts"><div id="s02-p1"><span>1</span>DETECT</div><i id="s02-a1"></i><div id="s02-p2"><span>2</span>RESPOND</div><i id="s02-a2"></i><div id="s02-p3"><span>3</span>SHARE</div></div>
`, `
    tl.fromTo("#s02-wrap", { scale: 1.08 }, { scale: 1.0, duration: D, ease: "power2.out" }, 0);
    tl.fromTo("#s02-name span, #s02-name", { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.5, ease: "expo.out" }, 0.25);
    inn("#s02-sub", 1.1);
    const P = ${t("s02", 0.42)};
    ["#s02-p1","#s02-p2","#s02-p3"].forEach((s, i) => inn(s, P + i * 0.9));
    tl.fromTo("#s02-a1", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.inOut" }, P + 0.45);
    tl.fromTo("#s02-a2", { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.inOut" }, P + 1.35);
`);

// 03 · stakes ------------------------------------------------------------------
S.s03 = (d) =>
  scene("s03", d, `
#s03-label { position: absolute; left: 130px; top: 110px; }
#s03-h { position: absolute; left: 130px; top: 160px; font-size: 96px; }
#s03-figs { position: absolute; left: 130px; right: 130px; top: 420px; display: grid; grid-template-columns: repeat(4, 1fr); border-top: 1px solid #1B1A1F; }
.s03-f { padding: 34px 30px 0 0; }
.s03-f + .s03-f { padding-left: 30px; border-left: 1px solid #E2E0D9; }
.s03-f b { display: block; white-space: nowrap; font-family: "Newsreader", serif; font-weight: 500; font-size: 96px; letter-spacing: -0.03em; line-height: 1; color: #B3261E; }
.s03-f.k b { color: #1B1A1F; }
.s03-f p { font-size: 28px; color: #36343B; margin-top: 18px; line-height: 1.35; }
.s03-f small { display: block; font: 500 28px "JetBrains Mono"; color: #8A8791; margin-top: 12px; }
#s03-agent { left: 640px; top: 560px; width: 1150px; font-size: 32px; }
#s03-agent .hl { background: rgba(240,122,111,.2); color: #F07A6F; border-radius: 6px; padding: 0 8px; margin-left: -8px; }
#s03-acap { position: absolute; left: 130px; top: 600px; width: 460px; font-size: 52px; }
`, `
    <span class="label" id="s03-label">The problem</span>
    <div class="serif" id="s03-h">It's not if your key leaks. It's <em>when.</em></div>
    <div id="s03-figs" data-hold>
      <div class="s03-f" id="s03-f1"><b>&lt;100 sec</b><p>A seed phrase pushed to GitHub, drained by bots</p><small>Decrypt</small></div>
      <div class="s03-f" id="s03-f2"><b>~2 min</b><p>Leaked tokens used after going public</p><small>ThreatDown</small></div>
      <div class="s03-f" id="s03-f3"><b>1 min</b><p>Fake cloud keys abused in a honeypot test</p><small>Comparitech</small></div>
      <div class="s03-f k" id="s03-f4"><b>0</b><p>Tripwires for crypto keys, until now</p><small>our search, 27 Nov 2026</small></div>
    </div>
    <div class="serif" id="s03-acap">AI agents hold keys <em>exactly where bots look.</em></div>
    <div class="term" id="s03-agent"><div class="bar"><i></i><i></i><i></i></div>
      <div class="ln" id="s03-a1"><span class="p">agent@server:~$</span> cat .env</div>
      <div class="ln" id="s03-a2"><span class="hl">AGENT_PRIVATE_KEY=0x5b1e77c0a9…92af</span></div>
      <div class="ln dim" id="s03-a3">RPC_URL=https://rpc1mainnet.qie.digital</div>
    </div>
`, `
    show("#s03-label", 0.2); inn("#s03-h", 0.3);
    ["#s03-f1","#s03-f2","#s03-f3","#s03-f4"].forEach((s, i) => inn(s, 1.4 + i * 0.85));
    const A = ${t("s03", 0.66)};
    tl.to("#s03-figs, #s03-h, #s03-label", { opacity: 0, filter: "blur(6px)", duration: 0.35, ease: "power3.in" }, A - 0.4);
    inn("#s03-acap", A); inn("#s03-agent", A + 0.2);
    ["#s03-a1","#s03-a2","#s03-a3"].forEach((s, i) => show(s, A + 0.6 + i * 0.45));
`);

// 04 · the twist ---------------------------------------------------------------
S.s04 = (d) =>
  scene("s04", d, `
#s04-plate { left: 130px; top: 130px; width: 820px; padding: 16px; }
#s04-plate img { width: 100%; height: 470px; object-fit: cover; border-radius: 6px; display: block; }
#s04-plate p { font-size: 28px; color: #8A8791; margin: 14px 4px 2px; }
#s04-scam { left: 1030px; top: 130px; width: 760px; padding: 34px 38px; }
#s04-scam .who { font: 500 28px "JetBrains Mono"; color: #8A8791; letter-spacing: .06em; }
#s04-scam .msg { font-size: 34px; margin-top: 14px; line-height: 1.35; }
#s04-strike { position: absolute; left: 24px; right: 24px; top: 50%; height: 4px; background: #B3261E; transform-origin: left center; }
#s04-bait { left: 1030px; top: 430px; width: 760px; font-size: 28px; }
#s04-tag { position: absolute; right: 26px; top: 26px; font: 600 28px "Inter"; background: #1B1A1F; color: #F4F3EF; border-radius: 999px; padding: 8px 16px; }
`, `
    <div class="card" id="s04-plate"><img src="assets/img/leak.jpg" alt=""><p>Plate II — every fake key carries the place you hid it.</p></div>
    <div class="card" id="s04-scam"><div class="who">SCAM DM</div><div class="msg">"Free wallet with $500 inside. Here's the seed phrase."</div><div id="s04-strike"></div></div>
    <div class="term" id="s04-bait"><div class="bar"><i></i><i></i><i></i></div>
      <div class="ln dim" id="s04-b1"># bait-1-github-my-repo-env.env</div>
      <div class="ln" id="s04-b2">PRIVATE_KEY=0xa6f55b89c8…70f2</div>
      <div class="ln" id="s04-b3">RPC_URL=https://rpc1mainnet.qie.digital</div>
      <div id="s04-tag">500 rUSD · can't move</div>
    </div>
    <div class="cap"><span class="label" id="s04-l">How it works</span><div class="serif line" id="s04-c">The bot's speed is what <em>catches</em> it.</div></div>
`, `
    inn("#s04-plate", 0.2); inn("#s04-scam", 0.7);
    tl.fromTo("#s04-strike", { scaleX: 0 }, { scaleX: 1, duration: 0.5, ease: "power3.inOut" }, ${t("s04", 0.24)});
    tl.to("#s04-scam", { opacity: 0.45, duration: 0.4 }, ${t("s04", 0.28)});
    inn("#s04-bait", ${t("s04", 0.34)});
    ["#s04-b1","#s04-b2","#s04-b3"].forEach((s, i) => show(s, ${t("s04", 0.34)} + 0.4 + i * 0.3));
    inn("#s04-tag", ${t("s04", 0.52)}, { duration: 0.4 });
    show("#s04-l", ${t("s04", 0.7)}); inn("#s04-c", ${t("s04", 0.72)});
`);

// 05 · set it up ---------------------------------------------------------------
S.s05 = (d) =>
  scene("s05", d, `
#s05-term { left: 130px; top: 110px; width: 1660px; font-size: 28px; line-height: 1.7; }
#s05-shot { left: 980px; top: 420px; width: 820px; padding: 10px; }
#s05-shot img { width: 100%; display: block; border-radius: 6px; }
`, `
    <div class="term" id="s05-term"><div class="bar"><i></i><i></i><i></i></div>
      <div class="ln" id="s05-1"><span class="p">$</span> npx github:tomcode1000/tripwire-qie vault --backup 0xDA3C…a3AA --delay 24h</div>
      <div class="ln ok" id="s05-2">  Vault 0x86D9eE5AC44951110eDB27Ed3e454ebA0b9C1557</div>
      <div class="ln" id="s05-3"><span class="p">$</span> … bait --label "github:cli-demo/.env" --label "notes:cli-demo.txt"</div>
      <div class="ln dim" id="s05-4">  0xA6f5…70F2  github:cli-demo/.env     0x6405…379a  notes:cli-demo.txt</div>
      <div class="ln" id="s05-5"><span class="p">$</span> … arm --vault 0x86D9…1557</div>
      <div class="ln ok" id="s05-6">  Trap 0x3eEf2ae30277763406aC73EAF6570f939E07324c is set with 2 fake key(s)</div>
      <div class="ln" id="s05-7"><span class="p">$</span> … status --trap 0x3eEf…324c</div>
      <div class="ln ok" id="s05-8">  trap can lock vault: yes · catches: 0 · vault open</div>
    </div>
    <div class="card" id="s05-shot"><img src="assets/shots/arm.png" alt=""></div>
    <div class="cap"><span class="label" id="s05-l">Set your alarm</span><div class="serif line" id="s05-c">Four commands. <em>Or five clicks.</em></div></div>
`, `
    inn("#s05-term", 0.15);
    const step = ${t("s05", 0.62)} / 8;
    ["#s05-1","#s05-2","#s05-3","#s05-4","#s05-5","#s05-6","#s05-7","#s05-8"].forEach((s, i) => show(s, 0.5 + i * step));
    tl.to("#s05-term", { opacity: 0.5, duration: 0.4 }, ${t("s05", 0.74)});
    inn("#s05-shot", ${t("s05", 0.74)});
    show("#s05-l", ${t("s05", 0.78)}); inn("#s05-c", ${t("s05", 0.8)});
`);

// 06 · the catch (peak) ------------------------------------------------------------
S.s06 = (d) =>
  scene("s06", d, `
#s06-case { left: 330px; top: 110px; width: 1260px; overflow: hidden; border-color: #CFCCC3; border-radius: 8px; }
#s06-case .wire { height: 7px; background: #B3261E; transform-origin: left center; }
#s06-case .top { display: flex; justify-content: space-between; align-items: center; padding: 20px 30px; background: #EDECE7; font: 600 26px "JetBrains Mono"; }
#s06-case .tag { background: #B3261E; color: #fff; border-radius: 999px; padding: 6px 18px; font: 600 28px "Inter"; letter-spacing: .06em; }
#s06-case .title { padding: 24px 30px; border-bottom: 1px solid #E2E0D9; font-size: 52px; }
#s06-case .rows { padding: 20px 30px 26px; }
.s06-r { display: grid; grid-template-columns: 110px 34px 1fr; align-items: center; font-size: 32px; padding: 10px 0; opacity: .18; }
.s06-r .tm { font: 500 28px "JetBrains Mono"; color: #36343B; }
.s06-r .dot { width: 16px; height: 16px; border-radius: 50%; background: #8A8791; }
.s06-r.bad .dot { background: #B3261E; } .s06-r.good .dot { background: #17754A; }
#s06-ex { left: 160px; top: 90px; width: 1600px; height: 900px; overflow: hidden; padding: 0; border: 0; opacity: 0; }
#s06-ex img { width: 1600px; display: block; }
#s06-exhl { position: absolute; left: 0; top: 243px; width: 1600px; height: 120px; border: 4px solid #F07A6F; border-radius: 8px; }
#s06-lock { position: absolute; left: 0; right: 0; top: 300px; text-align: center; opacity: 0; }
#s06-lock .label { display: block; margin-bottom: 26px; }
#s06-lock .reason { font: 500 120px "JetBrains Mono"; letter-spacing: -0.04em; }
#s06-lock .v { margin-top: 30px; font-size: 44px; }
#s06-w { position: absolute; left: 0; right: 0; top: 280px; text-align: center; opacity: 0; }
#s06-w .sw { font-family: "Newsreader", serif; font-weight: 500; font-size: 240px; letter-spacing: -0.04em; line-height: 1; }
#s06-w p { font-size: 40px; color: #36343B; margin-top: 20px; }
`, `
    <div class="card" id="s06-case"><div class="wire" id="s06-wire"></div>
      <div class="top"><span>INCIDENT TW-0001 · QIE TESTNET</span><span class="tag">TRIPPED</span></div>
      <div class="serif title">Someone used a stolen key. They got nothing.</div>
      <div class="rows">
        <div class="s06-r bad" id="s06-r1"><span class="tm">T+0 s</span><span class="dot"></span><span>The fake key tries to move 500 rUSD</span></div>
        <div class="s06-r good" id="s06-r2"><span class="tm">T+0 s</span><span class="dot"></span><span>The bait stays put. The owner's vault locks, same transaction</span></div>
        <div class="s06-r bad" id="s06-r3"><span class="tm">T+0 s</span><span class="dot"></span><span>The thief's address goes on the public blocklist</span></div>
      </div>
    </div>
    <div class="card" id="s06-ex"><img src="assets/shots/explorer-tx.png" alt=""><div id="s06-exhl"></div></div>
    <div id="s06-lock"><span class="label">Vault · locked · lock reason</span><div class="reason red">github:demo-repo/.env</div><div class="serif v">That's where they leaked.</div></div>
    <div id="s06-w"><div class="sw">7.7 s</div><p>TW-0002 · a second bot swept the fake key's gas. The watcher caught it.</p></div>
`, `
    inn("#s06-case", 0.15);
    tl.fromTo("#s06-wire", { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: "power3.inOut" }, 0.35);
    [["#s06-r1", 0.16], ["#s06-r2", 0.24], ["#s06-r3", 0.33]].forEach(([s, f]) => tl.fromTo(s, { opacity: 0.18 }, { opacity: 1, duration: 0.25 }, f * D));
    const B = ${t("s06", 0.47)};
    out("#s06-case", B - 0.3);
    tl.fromTo("#s06-ex", { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" }, B);
    tl.fromTo("#s06-ex img, #s06-exhl", { scale: 1, x: 0, y: 0 }, { scale: 1.45, x: 260, y: 40, duration: 2.4, ease: "power2.inOut", transformOrigin: "0% 0%" }, B + 0.5);
    tl.fromTo("#s06-exhl", { opacity: 0 }, { opacity: 1, duration: 0.2 }, B + 1.6);
    const C = ${t("s06", 0.6)};
    out("#s06-ex", C - 0.3);
    inn("#s06-lock", C);
    const W = ${t("s06", 0.8)};
    out("#s06-lock", W - 0.3);
    inn("#s06-w", W);
`);

// 07 · one catch protects everyone ------------------------------------------
S.s07 = (d) =>
  scene("s07", d, `
#s07-shot { left: 130px; top: 90px; width: 1100px; height: 640px; overflow: hidden; padding: 0; }
#s07-shot img { width: 1660px; display: block; margin: -415px 0 0 -280px; }
#s07-term { left: 990px; top: 300px; width: 800px; font-size: 28px; }
#s07-code { left: 130px; top: 780px; font-size: 30px; padding: 22px 34px; }
`, `
    <div class="card" id="s07-shot"><img src="assets/shots/registry.png" alt=""></div>
    <div class="term" id="s07-term"><div class="bar"><i></i><i></i><i></i></div>
      <div class="ln" id="s07-1"><span class="p">$</span> npx … check 0xEA5C…8aC7</div>
      <div class="ln bad" id="s07-2">BLOCKLISTED  took bait 1 time</div>
      <div class="ln" id="s07-3"><span class="p">$</span> echo $?</div>
      <div class="ln bad" id="s07-4">2</div>
    </div>
    <div class="term" id="s07-code"><div class="ln" id="s07-c"><span class="dim">// any contract on QIE</span>  require(!IFlagRegistry(BLOCKLIST).isFlagged(to));</div></div>
    <div class="cap" style="bottom:70px;display:none"></div>
`, `
    inn("#s07-shot", 0.15);
    tl.fromTo("#s07-shot img", { x: 0, y: 0 }, { x: -60, y: -40, duration: D, ease: "power1.inOut" }, 0);
    inn("#s07-term", ${t("s07", 0.3)});
    ["#s07-1","#s07-2","#s07-3","#s07-4"].forEach((s, i) => show(s, ${t("s07", 0.3)} + 0.4 + i * 0.4));
    inn("#s07-code", ${t("s07", 0.62)}); show("#s07-c", ${t("s07", 0.62)} + 0.3);
`);

// 08 · even with your real key ------------------------------------------------
S.s08 = (d) =>
  scene("s08", d, `
#s08-plate { right: 130px; top: 90px; width: 640px; padding: 14px; }
#s08-plate .ph { width: 100%; height: 760px; overflow: hidden; border-radius: 6px; }
#s08-plate img { width: 100%; height: 860px; object-fit: cover; display: block; }
#s08-plate p { font-size: 28px; color: #8A8791; margin: 12px 4px 0; }
#s08-label { position: absolute; left: 130px; top: 120px; }
#s08-h { position: absolute; left: 130px; top: 170px; width: 1000px; font-size: 84px; }
#s08-m { position: absolute; left: 130px; top: 520px; width: 1000px; border-top: 1px solid #1B1A1F; }
.s08-r { display: grid; grid-template-columns: 270px 1fr; gap: 20px; padding: 24px 0; border-bottom: 1px solid #E2E0D9; font-size: 30px; align-items: center; opacity: .2; }
.s08-k { display: flex; gap: 8px; }
.s08-k i { width: 52px; height: 52px; border-radius: 50%; border: 2px solid #CFCCC3; font: 600 28px "JetBrains Mono"; display: grid; place-items: center; font-style: normal; color: #6B6872; }
.s08-k i.on { background: #1B1A1F; border-color: #1B1A1F; color: #F4F3EF; }
`, `
    <div class="card" id="s08-plate"><div class="ph"><img id="s08-img" src="assets/img/timelock.jpg" alt=""></div><p>Plate III — a bank-vault time lock.</p></div>
    <span class="label" id="s08-label">Your funds</span>
    <div class="serif" id="s08-h">A thief with your real key <em>still waits 24 hours.</em></div>
    <div id="s08-m">
      <div class="s08-r" id="s08-r1"><div class="s08-k"><i class="on">F</i><i>E</i><i>B</i></div><div><b class="red">Gets nothing.</b> The attempt locks the vault.</div></div>
      <div class="s08-r" id="s08-r2"><div class="s08-k"><i class="on">F</i><i class="on">E</i><i>B</i></div><div><b class="red">Locked out.</b> Money can only go to your backup key.</div></div>
      <div class="s08-r" id="s08-r3"><div class="s08-k"><i>F</i><i class="on">E</i><i>B</i></div><div><b>Waits 24 hours.</b> You cancel it.</div></div>
    </div>
`, `
    inn("#s08-plate", 0.15);
    tl.fromTo("#s08-img", { y: 0 }, { y: -100, duration: D, ease: "power1.inOut" }, 0);
    show("#s08-label", 0.3); inn("#s08-h", 0.4);
    [["#s08-r1", 0.3], ["#s08-r2", 0.45], ["#s08-r3", 0.6]].forEach(([s, f]) => tl.fromTo(s, { opacity: 0.2 }, { opacity: 1, duration: 0.3 }, f * D));
`);

// 09 · proof ---------------------------------------------------------------------
S.s09 = (d) =>
  scene("s09", d, `
#s09-label { position: absolute; left: 130px; top: 110px; }
#s09-h { position: absolute; left: 130px; top: 160px; font-size: 96px; }
#s09-big { position: absolute; left: 130px; right: 130px; top: 360px; display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid #1B1A1F; }
#s09-big > div { padding: 30px 40px 0 0; }
#s09-big > div + div { padding-left: 40px; border-left: 1px solid #E2E0D9; }
#s09-big b { display: block; font-family: "Newsreader", serif; font-weight: 500; font-size: 230px; letter-spacing: -0.04em; line-height: .95; }
#s09-big p { font-size: 32px; color: #36343B; margin-top: 10px; }
.s09-bar { height: 22px; margin-top: 26px; border-radius: 3px; transform-origin: left center; transform: scaleX(0); }
#s09-ab { width: 100%; background: #B3261E; } #s09-bb { width: 3.4%; background: #17754A; }
#s09-small { position: absolute; left: 130px; right: 130px; bottom: 110px; display: flex; gap: 80px; font-size: 32px; }
#s09-small b { font-family: "Newsreader", serif; font-weight: 500; font-size: 64px; margin-right: 14px; }
`, `
    <span class="label" id="s09-label">Proof</span>
    <div class="serif" id="s09-h">We robbed ourselves <em>50 times.</em></div>
    <div id="s09-big">
      <div id="s09-a"><b class="red" id="s09-an">0</b><p>QIE stolen from normal wallets</p><div class="s09-bar" id="s09-ab"></div></div>
      <div id="s09-b"><b class="green" id="s09-bn">0</b><p>QIE stolen with Tripwire</p><div class="s09-bar" id="s09-bb"></div></div>
    </div>
    <div id="s09-small">
      <div id="s09-s1"><b>39/39</b>attacks on the bait caught</div>
      <div id="s09-s2"><b>0</b>innocents blocklisted</div>
      <div id="s09-s3"><b>72</b>tests, all public</div>
    </div>
`, `
    show("#s09-label", 0.2); inn("#s09-h", 0.3);
    const a = { v: 0 }, b = { v: 0 };
    inn("#s09-a", ${t("s09", 0.18)});
    tl.fromTo(a, { v: 0 }, { v: 400, duration: 1.1, ease: "expo.out", onUpdate: () => { document.querySelector("#s09-an").textContent = Math.round(a.v); } }, ${t("s09", 0.18)});
    inn("#s09-b", ${t("s09", 0.33)});
    tl.fromTo(b, { v: 0 }, { v: 13.5, duration: 1.1, ease: "expo.out", onUpdate: () => { document.querySelector("#s09-bn").textContent = b.v.toFixed(1); } }, ${t("s09", 0.33)});
    tl.fromTo("#s09-ab", { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "expo.out" }, ${t("s09", 0.18)} + 0.2);
    tl.fromTo("#s09-bb", { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "expo.out" }, ${t("s09", 0.33)} + 0.2);
    ["#s09-s1","#s09-s2","#s09-s3"].forEach((s, i) => inn(s, ${t("s09", 0.5)} + i * ${Math.round(t("s09", 0.13) * 100) / 100}));
`);

// 10 · why QIE + the honest part ---------------------------------------------------
S.s10 = (d) =>
  scene("s10", d, `
#s10-label { position: absolute; left: 130px; top: 130px; }
#s10-a, #s10-b { position: absolute; left: 130px; font-size: 104px; }
#s10-a { top: 190px; } #s10-b { top: 340px; }
#s10-a span, #s10-b span { color: #3D36C9; }
#s10-lim { position: absolute; left: 130px; right: 130px; top: 610px; border-top: 1px solid #1B1A1F; display: grid; grid-template-columns: 560px 1fr; gap: 40px; padding-top: 34px; }
#s10-lim b { font-family: "Newsreader", serif; font-weight: 500; font-size: 46px; line-height: 1.15; }
#s10-lim p { font-size: 32px; color: #36343B; line-height: 1.4; }
`, `
    <span class="label" id="s10-label">Why QIE</span>
    <div class="serif" id="s10-a">A transaction: <span>$0.000004.</span></div>
    <div class="serif" id="s10-b">The whole layer: <span>0.0042 QIE.</span></div>
    <div id="s10-lim" data-hold><b>What Tripwire won't do</b><p>Catch a thief who never touches the bait. The 24-hour wait on big withdrawals is what protects you then.</p></div>
`, `
    show("#s10-label", 0.2); inn("#s10-a", 0.3); inn("#s10-b", ${t("s10", 0.2)});
    inn("#s10-lim", ${t("s10", 0.5)});
`);

// 11 · close -----------------------------------------------------------------------
S.s11 = (d) =>
  scene("s11", d, `
#root { background: #0F0E12; color: #EFEDF3; }
#s11-wrap { position: absolute; inset: 0; }
#s11-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 62% 50%; }
#s11-fade { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(15,14,18,.95) 0%, rgba(15,14,18,.75) 38%, rgba(15,14,18,0) 70%); }
#s11-t { position: absolute; left: 130px; top: 300px; font-size: 150px; color: #EFEDF3; }
#s11-links { position: absolute; left: 136px; bottom: 140px; font: 500 28px/1.9 "JetBrains Mono"; color: #A29FAB; }
#s11-links b { color: #EFEDF3; font-weight: 500; }
`, `
    <div id="s11-wrap"><img id="s11-img" src="assets/img/hero-dark.jpg" alt=""></div>
    <div id="s11-fade"></div>
    <div class="serif" id="s11-t">Leave a key.<br><em>Catch the thief.</em></div>
    <div id="s11-links"><div id="s11-1"><b>tripwire.54-255-109-186.sslip.io</b></div><div id="s11-2">npx github:tomcode1000/tripwire-qie</div><div id="s11-3">github.com/tomcode1000/tripwire-qie</div></div>
`, `
    tl.fromTo("#s11-wrap", { scale: 1.06 }, { scale: 1.0, duration: D, ease: "power2.out" }, 0);
    tl.fromTo("#s11-t", { opacity: 0, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "expo.out" }, 0.4);
    ["#s11-1","#s11-2","#s11-3"].forEach((s, i) => inn(s, 1.6 + i * 0.25));
`);

// ---------------------------------------------------------------- write files
fs.mkdirSync(path.join(root, "compositions"), { recursive: true });
let at = 0;
const hosts = [], audio = [];
for (const s of scenes) {
  fs.writeFileSync(path.join(root, "compositions", `${s.id}.html`), S[s.id](s.dur));
  hosts.push(`      <div id="${s.id}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${at.toFixed(2)}" data-duration="${s.dur}" data-track-index="1" data-track-kind="graphics" data-width="1920" data-height="1080"></div>`);
  if (s.hasVo) audio.push(`      <audio id="vo-${s.id}" class="clip" src="assets/vo/${s.id}.mp3" data-start="${(at + LEAD).toFixed(2)}" data-duration="${s.vo}" data-track-index="3" data-volume="1"></audio>`);
  s.start = at;
  at = Math.round((at + s.dur) * 100) / 100;
}
const total = at;
// The tripwire as the transition: a taut line snaps across the frame at chosen seams.
const WIRES = { s02: "#1B1A1F", s03: "#1B1A1F", s06: "#B3261E", s08: "#1B1A1F", s10: "#1B1A1F", s11: "#EFEDF3" };
const overlays = [];
for (const s of scenes) {
  if (!WIRES[s.id]) continue;
  const id = "w" + s.id.slice(1), dur = 0.8, st = Math.max(0, s.start - 0.36);
  fs.writeFileSync(path.join(root, "compositions", id + ".html"), `<template>
  <style>
    #root { position: absolute; inset: 0; pointer-events: none; }
    #${id}-line { position: absolute; left: -2%; width: 104%; top: 54%; height: 3px; background: ${WIRES[s.id]}; transform-origin: left center; }
  </style>
  <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080" data-start="0" data-duration="${dur}" data-layout-allow-overflow>
    <div id="${id}-line"></div>
  </div>
  <script>
    const tl = gsap.timeline({ paused: true });
    tl.fromTo("#${id}-line", { scaleX: 0, rotation: -2.5, opacity: 1 }, { scaleX: 1, duration: 0.34, ease: "power3.in" }, 0);
    tl.to("#${id}-line", { scaleY: 0.2, opacity: 0, duration: 0.3, ease: "power2.out" }, 0.4);
    window.__timelines["${id}"] = tl;
  </script>
</template>
`);
  overlays.push(`      <div id="${id}" data-composition-id="${id}" data-composition-src="compositions/${id}.html" data-start="${st.toFixed(2)}" data-duration="${dur}" data-track-index="4" data-track-kind="graphics" data-width="1920" data-height="1080" style="z-index:10"></div>`);
}
const index = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1920, height=1080" />
    <title>Tripwire · demo</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.15.0/dist/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1920px; height: 1080px; overflow: hidden; background: #F4F3EF; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${total}" data-width="1920" data-height="1080">
${hosts.join("\n")}
${overlays.join("\n")}
${audio.join("\n")}
      <audio id="music" class="clip" src="assets/music/TheComplex.mp3" data-start="0" data-duration="${total}" data-track-index="2" data-volume="0.13" data-fade-in="1.5" data-fade-out="3"></audio>
    </div>
    <script>
      window.__timelines["main"] = gsap.timeline({ paused: true });
    </script>
  </body>
</html>
`;
fs.writeFileSync(path.join(root, "index.html"), index);
console.log(`total ${total.toFixed(1)} s · ${scenes.filter((s) => s.hasVo).length}/11 scenes with narration`);
for (const s of scenes) console.log(`  ${s.id}  start ${s.start.toFixed(1).padStart(6)}  dur ${s.dur}`);
