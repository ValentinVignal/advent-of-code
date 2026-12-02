import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

const instructions = textInput.split("").filter(Boolean);

const repeatingPattern = "roygbv";
const patternLength = repeatingPattern.length;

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

for (const instruction of instructions) {
  result += distances[currentChar][instruction];
  currentChar = instruction;
}

console.log(result); // 3798
