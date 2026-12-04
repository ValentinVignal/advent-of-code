import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

const allColors = ["r", "o", "y", "g", "b", "v"] as const;
type Color = (typeof allColors)[number];
type Char = Color | "?";
type BarCode = Char[];
type Instruction = Color[];

const barCodes = textInput
  .split("\n")
  .filter(Boolean)
  .map((line) => line.split("").filter(Boolean) as BarCode);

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
  // Start with the smallest instructions and increase.

  const findMinimumInstructionRecursive = (
    instructions: Instruction,
  ): number => {
    const nextBarCodeCharIndex = instructions.length;
    const nextBarCodeChar = barCode[nextBarCodeCharIndex];
    let nextPossibleInstructionChars: Color[];
    if (nextBarCodeChar === "?") {
      nextPossibleInstructionChars = allColors as unknown as Color[];
    } else {
      nextPossibleInstructionChars = [nextBarCodeChar];
    }

    const newPossibleInstructions = nextPossibleInstructionChars.map((char) => [
      ...instructions,
      char,
    ]);

    for (const instruction of newPossibleInstructions) {
      if (instructionMatchesBarCode(instruction, barCode)) {
        return instruction.length;
      }
    }

    if (instructions.length + 1 === barCode.length) {
      return barCode.length;
    }
    return Math.min(
      ...newPossibleInstructions.map((instruction) =>
        findMinimumInstructionRecursive(instruction),
      ),
    );
  };

  return findMinimumInstructionRecursive([]);
};

let result = 0;

for (const barCode of barCodes) {
  result += findMinimumInstructions(barCode);
}

console.log(result); // 8073
