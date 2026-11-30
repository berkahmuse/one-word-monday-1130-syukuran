// One Word for Monday — entry for @syukuran.
//
// The entry word is a fixed constant. The program is fully deterministic:
// no clock, no randomness, no network at run time. It writes the word to
// /output/entry.txt and nothing else.
//
// drand quicknet anchor, quoted 2026-11-30T17:10:17Z BEFORE the first write
// of this entry (chain 52db9ba70e0cc0f6eaf7803dd07447a1f5477735fd3f661792ba94600c84e971):
//   round:      34418417
//   randomness: c745b2ea4338d6d5d0e35b01b44be0cd7198b46825d73f6516e6b865550d86e2
//   signature:  8767799dd86ea92f4209fabb3bc6e6b6ef05d623a738064ba48f4820d336a310b13ce8c20c45da0dab42c7999ce72e21
// (The v2 /rounds/latest endpoint returns round + signature only; the
// randomness above is SHA-256 of the signature bytes, per the drand beacon
// spec — verified against round 34417676, whose published randomness
// effac70a044222a89530376e9b61784deb1efd0ad685e9ce3f4ad1c611fd8624 equals
// SHA-256 of that round's signature bytes.)
// Independent verification confirmed for THIS round too: SHA-256 of the
// quoted signature bytes equals the quoted randomness above, so the
// randomness label is correct — the value is the true randomness,
// not the signature.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Dayone";

function assertValidEntry(word: string): void {
  const len = [...word].length;
  if (len < 1 || len > 20) {
    throw new Error(`entry must be 1-20 characters, got ${len}`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word with no spaces");
  }
  if (/[\u0000-\u001F\u007F]/.test(word)) {
    throw new Error("entry must not contain control characters");
  }
}

assertValidEntry(WORD);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`wrote /output/entry.txt (${[...WORD].length} chars)`);
