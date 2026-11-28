# Tripwire: demo video script (about 3:10)

**Goal:** a judge who watches only the first 30 seconds can say what problem we solve, what Tripwire is,
and how it works. Everything after that is proof.

**Structure:** cold open → the answer in one breath → stakes with receipts → the twist → live setup →
the catch (real transaction) → one catch protects everyone → the vault → we robbed ourselves 50 times →
why QIE + honest limit → close.

**Lessons from the Zelkaro video (24 Nov), applied here**
- Keep: receipts on screen, real product footage, an honest beat, one big serif line per scene with a small
  mono label above it, Fish Audio narration, nothing staged without saying so.
- Fix: Zelkaro said what it was at 0:42. Tripwire says the problem, the product and the mechanism by 0:27.
- Fix: one recurring visual metaphor, the taut steel wire and brass pin from the hero photo, opens, marks
  each catch (the wire "plucks"), and closes the video.
- Fix: the emotional peak is a real QIE testnet transaction (TW-0001), not a slide.

**Format:** 1920×1080, 30 fps, burned-in captions, dark and light scenes from the site's own design system
(paper #F4F3EF, ink #1B1A1F, indigo #3D36C9, red #B3261E only for "caught/stolen", green #17754A only for "safe").
Narration: Fish Audio, calm, low, measured. Music: a soft low pulse; one clean metallic *ping* (a plucked
wire) at every catch. About 470 words of narration at ~150 words a minute.

---

### 1 · COLD OPEN (0:00 – 0:12)
**Visual:** dark terminal. `git add .` → `git commit -m "quick fix"` → `git push`. The diff briefly shows a
line `PRIVATE_KEY=0x8f3a…` highlighted. A small timer appears in the corner and counts up. At 0:09 a
block-explorer row slides in, red: *Transfer out · entire balance*. Corner tag: **Reenactment · based on a real case**.
**On-screen:** `under 100 seconds`
**VO:** "You push a commit. There's a private key in it. Under a hundred seconds later, a bot has emptied the
wallet. And you'll never find out where it leaked."
**Sound:** keyboard, then silence, then a low thud on the red row.

### 2 · THE ANSWER (0:12 – 0:27)
**Visual:** cut to the hero photograph (`web/img/hero-light.jpg`): limestone, the taut steel wire, the brass
pin. Slow push-in. Title resolves in serif: **Tripwire**. Under it, small caps: *The theft-alarm layer for QIE*.
Then three words appear in a row, mono, each with a hairline under it: **DETECT · RESPOND · SHARE**.
**VO:** "Tripwire is the theft-alarm layer for QIE. You hide fake keys where real keys leak. The moment anyone
uses one, your funds lock in the same transaction, and the thief goes on a blocklist every app on QIE can check."
**Sound:** the wire *ping* as the title lands.

### 3 · STAKES (0:27 – 0:47)
**Visual:** the site's figure band from § 01, numbers counting up in red serif: **<100 sec · ~2 min · 1 min**,
then a black **0**. Each with its footnote source visible (Decrypt, ThreatDown, Comparitech, our search).
Then a server rack icon-free shot: a terminal `cat .env` on an AI agent's server showing `AGENT_PRIVATE_KEY=…`.
**On-screen:** label `THE PROBLEM` · line *It's not if your key leaks. It's when.*
**VO:** "This isn't rare. Bots watch GitHub, npm and paste sites around the clock, and they're faster than you.
Cloud keys have tripwires. Crypto keys had none. And now AI agents hold keys too, in dot-env files on servers,
exactly where the bots look."

### 4 · THE TWIST (0:47 – 1:02)
**Visual:** Plate II, the evidence envelope with the red thread (`web/img/leak.jpg`). Split screen:
left, a scam message *"Free wallet with $500, here's the seed phrase"* struck through in red; right, our fake
key file `bait-1-github-my-repo-env.env` with `PRIVATE_KEY=0x…` and a tag **500 rUSD · can't move**.
**On-screen:** label `HOW IT WORKS` · line *The bot's speed is what catches it.*
**VO:** "Scammers trap greedy people with fake free-money wallets. We flipped the trick. Our fake key looks
like a wallet with five hundred dollars in it, but that money can never move. A bot grabbing it is your alarm,
while your real key is still safe."

### 5 · SET IT IN A MINUTE (1:02 – 1:24)
**Visual:** real terminal recording of the CLI run (`docs/runs/2026-11-28-qieTestnet-cli-run.json`), sped up
where it waits on blocks:
`npx github:tomcode1000/tripwire-qie vault --backup 0xDA3C… --delay 24h` → `Vault 0x86D9…1557`
`… bait --label "github:cli-demo/.env" --label "notes:cli-demo.txt"` → two fake keys listed
`… arm --vault 0x86D9…` → `Trap 0x3eEf…324c is set`
`… status --trap 0x3eEf…` → `trap can lock vault: yes · catches: 0`
Then a 3-second cut to the website's **Set your alarm** page (five steps) to show the no-code path.
**On-screen:** label `SET YOUR ALARM` · line *Four commands. Or five clicks.*
**VO:** "Setting it up takes four commands. Create a vault. Make fake keys, each one labelled with where you'll
hide it. Set the trap with your offline backup key. Done. Or do it in the browser, with no code at all."

### 6 · THE CATCH (1:24 – 1:56)  ← the peak
**Visual:** the site's incident case file **TW-0001**, timeline rows lighting up one by one with the *ping*:
1. red · *the fake key tries to move 500 rUSD*
2. green · *the bait stays put; the owner's funds lock in the same transaction*
3. red · *the thief's address goes on the public blocklist*
Cut to the QIE testnet explorer: transaction `0xb263…7a04`, block 10,007,538. Then the vault field
**Locked**, and the lock reason in mono, enlarged: **github:demo-repo/.env**.
Then TW-0002: sweep tx → keeper report tx, a stopwatch reading **7.7 s**.
**On-screen:** label `INCIDENT TW-0001 · QIE TESTNET` · line *Someone used a stolen key. They got nothing.*
**VO:** "Now the theft. This is a real transaction on QIE testnet. A stolen fake key tries to take the five
hundred. It gets nothing. In that same transaction, the owner's vault locks, and the lock says exactly where
they leaked: github, demo-repo, dot-env. A second bot went for the key's gas instead. The watcher caught it
seven point seven seconds later."

### 7 · ONE CATCH PROTECTS EVERYONE (1:56 – 2:14)
**Visual:** Plate IV, the archival ledger with the indigo ribbon (`web/img/ledger.jpg`), then the live
**Blocklist** page: two rows with red *Blocklisted* tags. Type the thief's address into *Is this address safe
to pay?* → **● Flagged · took bait 1 time**. Then terminal: `npx … check 0xEA5C…` → `BLOCKLISTED` and
`echo $?` → `2`. Then the one Solidity line:
`require(!IFlagRegistry(BLOCKLIST).isFlagged(to));`
**On-screen:** label `SHARE` · line *One catch protects everyone on QIE.*
**VO:** "And the thief doesn't just fail once. Their address lands on a public blocklist. Any wallet, contract
or AI agent on QIE can refuse them with one call. One catch protects everyone."

### 8 · EVEN WITH YOUR REAL KEY (2:14 – 2:30)
**Visual:** Plate III, the bank-vault time lock (`web/img/timelock.jpg`), slow pan across the three dials.
Then the site's access table: *Fake key · Everyday key · Backup key*, rows highlighting.
**On-screen:** label `YOUR FUNDS` · line *A thief with your real key still waits 24 hours.*
**VO:** "What if they have your real key too? Big withdrawals wait twenty-four hours, and only your offline
backup key can change the rules. Banks have put time locks on vault doors for a hundred years. Same idea."

### 9 · WE ROBBED OURSELVES 50 TIMES (2:30 – 2:48)
**Visual:** the Proof page figure band: **400** (red) vs **13.5** (green); then **39/39** and **0**;
then a quick scroll of the attack table and the CI badge **72 tests passing**.
**On-screen:** label `PROOF` · line *We robbed ourselves 50 times.*
**VO:** "Then we robbed ourselves fifty times. Normal wallets lost four hundred QIE. Tripwire lost thirteen and
a half. Every attack that touched the bait was caught, and not one innocent address was blocklisted. Seventy-two
tests, all public."

### 10 · WHY QIE, AND THE HONEST PART (2:48 – 3:02)
**Visual:** two lines set large in serif, one after the other:
*A transaction: $0.000004.* · *The whole layer: 0.0042 QIE to deploy.*
Then the "What Tripwire won't do" list from the site, first row highlighted.
**On-screen:** label `WHY QIE`
**VO:** "It only works this well on QIE. Planting bait costs four millionths of a dollar, and the whole layer
deploys for under a cent. And we'll be straight with you: a thief who never touches the bait won't trip it.
That's what the twenty-four-hour wait is for."

### 11 · CLOSE (3:02 – 3:14)
**Visual:** the night hero photograph (`web/img/hero-dark.jpg`): the pin in a single beam of light. The wire
*pings* once. Text fades up in serif: **Leave a key. Catch the thief.** Then, small, mono:
`tripwire.54-255-109-186.sslip.io` · `npx github:tomcode1000/tripwire-qie` · `github.com/tomcode1000/tripwire-qie`
**VO:** "Tripwire. Leave a key. Catch the thief."
**Sound:** pulse ends on the ping; one second of silence.

---

## What to capture before editing

| Asset | Where | Notes |
|---|---|---|
| Hero photos (light, dark), plates II–IV | `web/img/` | already in the repo |
| CLI run | record a terminal replaying the commands in scene 5 | real output is in `docs/runs/2026-11-28-qieTestnet-cli-run.json`; use a large mono font |
| TW-0001 case file | `incident.html` on the live site | scroll and highlight each timeline row |
| Explorer pages | testnet.qie.digital/tx/0xb26388…7a04 and the keeper txs | real pages, no edits |
| Blocklist check | `registry.html`, type the thief address | live read |
| Proof figures | `evidence.html` | 400 / 13.5 / 72 tests |
| Cold-open reenactment | a throwaway repo with a fake `.env` | label it "Reenactment" on screen |

## Facts the narration relies on (all must stay true)

| Line | Source |
|---|---|
| "under a hundred seconds" | Decrypt, docs/REFERENCES.md |
| "Cloud keys have tripwires. Crypto keys had none." | canary tokens exist for cloud keys; none found for crypto keys (REFERENCES.md) |
| TW-0001, block 10,007,538, lock reason github:demo-repo/.env | docs/runs/2026-11-27-qieTestnet-live-trip.json |
| "seven point seven seconds" | docs/runs/2026-11-27-qieTestnet-keeper-sweep.json |
| 400 / 13.5 / 39 of 39 / 0 innocent | docs/EVAL.md |
| 72 tests | docs/assets/test-summary.json |
| $0.000004 per transaction, 0.0042 QIE to deploy | docs/runs/2026-11-27-qie-activity-summary.json, deployments/qieTestnet.json |
| "exit code 2" on check | docs/runs/2026-11-28-qieTestnet-cli-run.json |
