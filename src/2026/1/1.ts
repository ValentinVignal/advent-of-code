import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

const ids = textInput.split("\n").map(Number);

const idCounts = new Map<number, number>();

for (const id of ids) {
  idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
}

const idsWithCount = [...idCounts.entries()].map(([id, count]) => ({
  id,
  count,
}));

idsWithCount.sort((a, b) => b.count - a.count);

const mostCommon = idsWithCount.slice(0, 3).map((a) => a.id);

const result = mostCommon.reduce((a, b) => a * b, 1);

console.log(result); // 182499840
