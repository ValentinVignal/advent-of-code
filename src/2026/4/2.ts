import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

const allColors = ["r", "o", "y", "g", "b", "v"] as const;
type Color = (typeof allColors)[number];
type Char = Color | "?";
type BarCode = Char[];

const barCode = textInput
  .replaceAll("\n", "")
  .split("")
  .filter(Boolean) as BarCode;

let result: number;

// Starting at 2 because the input has more than 2 different letters.
outer: for (let offset = 2; offset <= barCode.length; offset++) {
  let matches = true;
  inner: for (let index = 0; index < offset; index++) {
    const allCharsForIndex = barCode.filter((_, i) => i % offset === index);
    const set = new Set(allCharsForIndex);
    if (set.size === 1) {
      continue;
    } else if (set.size > 2) {
      matches = false;
      break inner;
    } else if (set.has("?")) {
      continue;
    } else {
      matches = false;
      break inner;
    }
  }

  if (matches) {
    result = offset;
    break outer;
  }
}

// x < 23966 < 23986
console.log(result!); // 1861
