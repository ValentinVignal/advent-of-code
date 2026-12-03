import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

type Tile = "#" | ".";

const map = textInput
  .split("\n")
  .map((line) => line.split("").filter(Boolean) as Tile[])
  .filter(Boolean);

type XY = { x: number; y: number };

let result = 0;

/*

....a..
.......
d......
.......
......b
.......
..c....

 */

for (let topLeftRowIndex = 0; topLeftRowIndex < map.length; topLeftRowIndex++) {
  for (
    let topLeftColumnIndex = 0;
    topLeftColumnIndex < map[0].length;
    topLeftColumnIndex++
  ) {
    if (map[topLeftRowIndex][topLeftColumnIndex] === ".") continue;

    // This could be a top left corner.
    // Find the top right corner.

    for (
      let topRightRowIndex = topLeftRowIndex;
      topRightRowIndex < map.length;
      topRightRowIndex++
    ) {
      for (
        let topRightColumnIndex = topLeftColumnIndex + 1;
        topRightColumnIndex < map[0].length;
        topRightColumnIndex++
      ) {
        if (
          topRightRowIndex === topLeftRowIndex &&
          topRightColumnIndex === topLeftColumnIndex
        )
          continue;

        if (map[topRightRowIndex][topRightColumnIndex] === ".") continue;

        // We found a potential right corner.
        const delta: XY = {
          x: topRightColumnIndex - topLeftColumnIndex,
          y: topRightRowIndex - topLeftRowIndex,
        };

        // Check the bottom left corner.
        const bottomLeftRowIndex = topLeftRowIndex + delta.x;
        const bottomLeftColumnIndex = topLeftColumnIndex - delta.y;
        if (
          !(bottomLeftRowIndex < map.length) ||
          !(0 <= bottomLeftColumnIndex) ||
          map[bottomLeftRowIndex][bottomLeftColumnIndex] !== "#"
        )
          continue;

        // Check the bottom right corner.
        const bottomRightRowIndex = topRightRowIndex + delta.x;
        const bottomRightColumnIndex = topRightColumnIndex - delta.y;
        if (
          !(bottomRightRowIndex < map.length) ||
          !(bottomRightColumnIndex < map[0].length) ||
          map[bottomRightRowIndex][bottomRightColumnIndex] !== "#"
        )
          continue;

        result++;
      }
    }
  }
}

// x < 2492 < 95814 < 99305
console.log(result); // 2467
