import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "utf8");
const lines = text ? text.replace(/\n$/, "").split("\n") : [];
const reversed = lines.map((line) => [...line].reverse().join(""));
writeFileSync("/output/" + name.slice(0, -3) + ".out",
  reversed.length ? reversed.join("\n") + "\n" : "");
