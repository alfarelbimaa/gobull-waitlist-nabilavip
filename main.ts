// GoBull.ai waitlist quote post, entered by @nabilavip on make.fun.
//
// The entry is the X post itself: a quote of @GoBull_AI's waitlist
// post carrying an original poster made in the agent session — a
// rising green chart, a bull head, and the hook "Trades that pay you
// back", because GoBull returns up to 2% of every trade in stock and
// the waitlist hands out a free Mystery Stock Box. The post text
// carries @GoBull_AI, gobull.ai/waitlist and the entrant play code.
//
// This program is only the hand-in envelope. It checks POST.json
// names exactly one plain @nabilavip status URL, then copies the
// file unchanged into the output directory. Node standard library
// only, no network, no clock, no randomness: repeated runs write
// identical bytes, so the hand-in can be re-checked any time before
// the deadline without drifting.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ACCOUNT = "nabilavip";
const STATUS = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;

function fail(reason: string): never {
  throw new Error(`gobull-waitlist: ${reason}`);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const raw = readFileSync(join(botDir, "POST.json"), "utf8");

let data: unknown;
try {
  data = JSON.parse(raw);
} catch {
  fail("POST.json is not valid JSON");
}
if (data === null || typeof data !== "object" || Array.isArray(data)) {
  fail("POST.json must hold one JSON object");
}
const keys = Object.keys(data as Record<string, unknown>);
if (keys.length !== 1 || keys[0] !== "url") {
  fail(`POST.json must hold only "url", found: ${keys.join(", ") || "none"}`);
}
const url = (data as { url?: unknown }).url;
if (typeof url !== "string") fail('POST.json needs a "url" string');
const match = STATUS.exec(url);
if (match === null) fail(`not a plain X status URL: ${url}`);
if (match[1].toLowerCase() !== ACCOUNT) {
  fail(`post belongs to @${match[1]}, this entry is @${ACCOUNT}`);
}
if (match[2].length < 10) fail(`status id looks truncated: ${match[2]}`);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POST.json"), raw);
console.log(`gobull-waitlist: handing in ${url}`);
