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

const seen = new Set<number>();

const list: number[] = [0];

while (list.length) {
  const value = list.pop()!;

  if (seen.has(value)) continue;
  seen.add(value);

  for (const button of buttons) {
    let newValue: number;
    switch (button.type) {
      case ButtonPressType.A:
        newValue = value * 10 + button.value;
        break;
      case ButtonPressType.StartA:
        newValue = value * button.value;
        break;
      case ButtonPressType.SlashA:
        newValue = Math.floor(value / button.value);
        break;
      case ButtonPressType.Arrow:
        const str = value
          .toString()
          .replaceAll(button.a.toString(), button.b.toString());
        newValue = parseInt(str);
        break;
      case ButtonPressType.Oct:
        newValue = parseInt(value.toString(8));
        break;
      case ButtonPressType.Bksp:
        newValue = Math.floor(value / 10);
        break;
    }
    if (newValue >= 10000) continue; // To high for the 4 digit display

    list.push(newValue);
  }
}

let result = 0;
for (const value of seen) {
  result += value;
}

// 15250 < x
console.log(result); // 15355
