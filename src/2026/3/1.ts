import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

type Tile = "#" | ".";

const map = textInput
  .split("\n")
  .map((line) => line.split("").filter(Boolean) as Tile[])
  .filter(Boolean);

let result = 0;

for (let rowIndex = 0; rowIndex < map.length; rowIndex++) {
  for (let columnIndex = 0; columnIndex < map[0].length; columnIndex++) {
    const char = map[rowIndex][columnIndex];
    if (char === ".") continue;

    // This could be a top left corner.
    // Find the diagonal corner.
    for (
      let offset = 1;
      rowIndex + offset < map.length && columnIndex + offset < map[0].length;
      offset++
    ) {
      const rowIndex2 = rowIndex + offset;
      const columnIndex2 = columnIndex + offset;
      const char2 = map[rowIndex2][columnIndex2];
      if (char2 === ".") continue;

      // It could a diagonal.

      // Verify the other corners exist.
      if (
        map[rowIndex][columnIndex2] === "." ||
        map[rowIndex2][columnIndex] === "."
      )
        continue;

      // We found a
      result++;
    }
  }
}

console.log(result); // 413
