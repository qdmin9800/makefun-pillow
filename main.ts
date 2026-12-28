import { mkdirSync, writeFileSync } from "fs";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(output, { recursive: true });
writeFileSync(
  output + "/entry.txt",
  "I've absorbed your drool, sweat and 3 a.m. punches for years, and you still flip me over looking for a cleaner employee.\n",
);
