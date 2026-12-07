import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

enum InstructionType {
  At,
  From,
  Between,
}

type XY = {
  x: number;
  y: number;
};

type AtInstruction = {
  type: InstructionType.At;
  location: XY;
};

type FromInstruction = {
  type: InstructionType.From;
  origin: string;
  delta: XY;
};

type BetweenInstruction = {
  type: InstructionType.Between;
  a: string;
  b: string;
};

type Instruction = { node: string } & (
  | AtInstruction
  | FromInstruction
  | BetweenInstruction
);

const instructions: Instruction[] = textInput.split("\n").map((line) => {
  const [node, restFromNode] = line.split(" is ");
  if (restFromNode.startsWith("at ")) {
    const [x, y] = restFromNode.split("at ")[1].split(",").map(Number);
    return {
      node,
      type: InstructionType.At,
      location: { x, y },
    };
  } else if (restFromNode.startsWith("between")) {
    const [a, b] = restFromNode.split("between ")[1].split(" and ");
    return {
      node,
      type: InstructionType.Between,
      a,
      b,
    };
  } else {
    const [xyString, origin] = restFromNode.split(" from ");
    const [x, y] = xyString.split(",").map(Number);
    return {
      node,
      type: InstructionType.From,
      origin,
      delta: { x, y },
    };
  }
});

const addXY = (a: XY, b: XY): XY => {
  return {
    x: a.x + b.x,
    y: a.y + b.y,
  };
};

const multiplyXY = (m: number, x: XY): XY => {
  return {
    x: m * x.x,
    y: m * x.y,
  };
};

const positions = new Map<string, XY>();

while (!positions.has("SHOVEL")) {
  for (const instruction of instructions) {
    if (positions.has(instruction.node)) continue;

    switch (instruction.type) {
      case InstructionType.At:
        positions.set(instruction.node, instruction.location);
        break;
      case InstructionType.From:
        if (!positions.has(instruction.origin)) continue;
        positions.set(
          instruction.node,
          addXY(positions.get(instruction.origin)!, instruction.delta),
        );
        break;
      case InstructionType.Between:
        if (!positions.has(instruction.a) || !positions.has(instruction.b)) {
          continue;
        }
        positions.set(
          instruction.node,
          multiplyXY(
            0.5,
            addXY(positions.get(instruction.a)!, positions.get(instruction.b)!),
          ),
        );
        break;
    }
  }
}

const result = positions.get("SHOVEL")!;

console.log(`${result.x},${result.y}`); // 10827,17550
