// Generates one narration file per scene with Fish Audio (model s1) and records each duration.
// Reads FISH_API_KEY from ../../.env (the repo's git-ignored .env). Usage: node tools/tts.cjs [sceneId...]
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const root = path.join(__dirname, "..");
const envFile = path.join(root, "..", ".env");
const key = (fs.readFileSync(envFile, "utf8").match(/^FISH_API_KEY=(.+)$/m) || [])[1]?.trim();
if (!key) throw new Error("FISH_API_KEY is not set in tripwire/.env");

const lines = JSON.parse(fs.readFileSync(path.join(root, "vo", "lines.json"), "utf8"));
const only = process.argv.slice(2);
const outDir = path.join(root, "assets", "vo");
fs.mkdirSync(outDir, { recursive: true });
const durFile = path.join(root, "vo", "durations.json");
const durations = fs.existsSync(durFile) ? JSON.parse(fs.readFileSync(durFile, "utf8")) : {};
const VOICE = process.env.FISH_VOICE_ID || ""; // optional reference_id of a Fish voice

(async () => {
  for (const { id, text } of lines) {
    if (only.length && !only.includes(id)) continue;
    const existing = path.join(outDir, `${id}.mp3`);
    if (!only.length && fs.existsSync(existing) && durations[id]) { console.log(`${id}  ${durations[id]} s (kept)`); continue; }
    const body = { text, format: "mp3", mp3_bitrate: 128, normalize: true, latency: "normal" };
    if (VOICE) body.reference_id = VOICE;
    let res;
    for (let attempt = 1; ; attempt++) {
      try {
        res = await fetch("https://api.fish.audio/v1/tts", {
          method: "POST",
          headers: { Authorization: `Bearer ${key}`, "content-type": "application/json", model: "s1" },
          body: JSON.stringify(body),
        });
        if (res.status >= 500 && attempt < 4) throw new Error(`status ${res.status}`);
        break;
      } catch (e) {
        if (attempt >= 4) throw e;
        await new Promise((r) => setTimeout(r, 3000 * attempt));
      }
    }
    if (!res.ok) throw new Error(`${id}: Fish Audio ${res.status} ${await res.text()}`);
    const file = path.join(outDir, `${id}.mp3`);
    fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    const d = parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString());
    durations[id] = Math.round(d * 100) / 100;
    console.log(`${id}  ${durations[id]} s`);
    fs.writeFileSync(durFile, JSON.stringify(durations, null, 2) + "\n");
  }
  fs.writeFileSync(durFile, JSON.stringify(durations, null, 2) + "\n");
})().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
