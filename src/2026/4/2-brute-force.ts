import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

const allColors = ["r", "o", "y", "g", "b", "v"] as const;
type Color = (typeof allColors)[number];
type Char = Color | "?";
type BarCode = Char[];
type Instruction = Color[];

const barCode = textInput
  .replace("\n", "")
  .split("")
  .filter(Boolean) as BarCode;

const instructionMatchesBarCode = (
  instruction: Instruction,
  barCode: BarCode,
): boolean => {
  for (const [index, barCodeChar] of barCode.entries()) {
    if (barCodeChar === "?") {
      continue;
    }
    const instructionChar = instruction[index % instruction.length];
    if (instructionChar !== barCodeChar) return false;
  }
  return true;
};

const findMinimumInstructions = (barCode: BarCode): number => {
  let possibleInstructions: Instruction[] = [[]];

  let i = 0;

  while (possibleInstructions.length) {
    i++;
    const possibleInstruction = possibleInstructions.shift()!;
    if (!(i % 10000)) {
      console.log(i, possibleInstruction.length);
    }

    const nextBarCodeCharIndex = possibleInstruction.length;
    const nextBarCodeChar = barCode[nextBarCodeCharIndex];
    let nextPossibleInstructionChars: Color[];
    if (nextBarCodeChar === "?") {
      nextPossibleInstructionChars = allColors as unknown as Color[];
    } else {
      nextPossibleInstructionChars = [nextBarCodeChar];
    }

    const newPossibleInstructions = nextPossibleInstructionChars.map((char) => [
      ...possibleInstruction,
      char,
    ]);

    for (const instruction of newPossibleInstructions) {
      if (instructionMatchesBarCode(instruction, barCode)) {
        return instruction.length;
      }
    }

    possibleInstructions.push(...newPossibleInstructions);
  }
  throw Error("Should not be reached");
};

let result = findMinimumInstructions(barCode);

console.log(result); // 8073
