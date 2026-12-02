import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

const instructions = textInput.split("").filter(Boolean);

const repeatingPattern = "roygbv";
const patternLength = repeatingPattern.length;

const charCount: { [char: string]: number } = {};

for (const char of repeatingPattern) {
  charCount[char] = 0;
}

for (const instruction of instructions) {
  charCount[instruction]++;
}

const rearrangedInstructions = [
  repeatingPattern[0],
  ...repeatingPattern.slice(1).split("").reverse(),
];

const distances: { [from: string]: { [to: string]: number } } = {};

for (let fromIndex = 0; fromIndex < repeatingPattern.length; fromIndex++) {
  const fromChar = repeatingPattern[fromIndex];
  const distancesFromChar: { [to: string]: number } = {};
  for (let toIndex = 0; toIndex < repeatingPattern.length; toIndex++) {
    const toChar = repeatingPattern[toIndex];
    let distance = (toIndex - fromIndex + patternLength) % patternLength;
    if (!distance) distance = patternLength;
    distancesFromChar[toChar] = distance;
  }
  distances[fromChar] = distancesFromChar;
}

let currentChar = "r";
let result = 0;

for (const instruction of rearrangedInstructions) {
  if (!charCount[instruction]) continue;
  if (instruction === currentChar) {
    result += charCount[instruction] * distances[currentChar][instruction];
  } else {
    result += distances[currentChar][instruction];
    result +=
      Math.max(0, charCount[instruction] - 1) *
      distances[instruction][instruction];
    currentChar = instruction;
  }
}

// != 6319
console.log(result); // 6313
