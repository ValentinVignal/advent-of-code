import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

enum ButtonPressType {
  A,
  StartA,
  SlashA,
  Arrow,
  Oct,
  Bksp,
}

type A = {
  type: ButtonPressType.A;
  value: number;
};

type StartA = {
  type: ButtonPressType.StartA;
  value: number;
};

type SlashA = {
  type: ButtonPressType.SlashA;
  value: number;
};

type Arrow = {
  type: ButtonPressType.Arrow;
  a: number;
  b: number;
};

type Oct = {
  type: ButtonPressType.Oct;
};

type Bksp = {
  type: ButtonPressType.Bksp;
};

type Button = A | StartA | SlashA | Arrow | Oct | Bksp;

const buttons: Button[] = textInput.split(" ").map((input) => {
  const str = input.slice(1, -1);
  if (str === "oct") {
    return {
      type: ButtonPressType.Oct,
    };
  } else if (str === "bksp") {
    return {
      type: ButtonPressType.Bksp,
    };
  } else if (str.startsWith("*")) {
    return {
      type: ButtonPressType.StartA,
      value: Number(str.slice(1)),
    };
  } else if (str.startsWith("/")) {
    return {
      type: ButtonPressType.SlashA,
      value: Number(str.slice(1)),
    };
  } else if (str.includes("->")) {
    const [a, b] = str.split("->").map(Number);
    return {
      type: ButtonPressType.Arrow,
      a,
      b,
    };
  } else {
    return {
      type: ButtonPressType.A,
      value: parseInt(str),
    };
  }
});

const reachableValues = new Set<number>([0]);

const findValues = (currentValue: number, depth: number): void => {
  if (depth === 3) return;

  for (const button of buttons) {
    let newValue: number;
    switch (button.type) {
      case ButtonPressType.A:
        newValue = currentValue * 10 + button.value;
        break;
      case ButtonPressType.StartA:
        newValue = currentValue * button.value;
        break;
      case ButtonPressType.SlashA:
        newValue = Math.floor(currentValue / button.value);
        break;
      case ButtonPressType.Arrow:
        const str = currentValue
          .toString()
          .replaceAll(button.a.toString(), button.b.toString());
        newValue = parseInt(str);
        break;
      case ButtonPressType.Oct:
        newValue = parseInt(currentValue.toString(8));
        break;
      case ButtonPressType.Bksp:
        newValue = Math.floor(currentValue / 10);
        break;
    }
    reachableValues.add(newValue!);

    findValues(newValue!, depth + 1);
  }
};

findValues(0, 0);

let result = 0;
for (const value of reachableValues) {
  result += value;
}

console.log([...reachableValues].sort((a, b) => a - b));

// 15250 < x
console.log(result); // 15355
