import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(out + "/entry.txt", "Dear boss, your 'quick sync' has 47 slides, so I have scheduled my resignation as a recurring meeting.\n");
