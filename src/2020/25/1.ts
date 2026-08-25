import { readFileSync } from "fs";
import * as path from "path";

const example = false;

const textInput = readFileSync(
  path.join(__dirname, `input${example ? "-example" : ""}.txt`),
  "utf-8",
);

const [publicKey1, publicKey2] = textInput.split("\n").map(Number).map(BigInt);

const modulo = 20201227n;
const subjectNumber = 7n;

let loopSize = 1n;
let loopSize1: bigint | null = null;
let loopSize2: bigint | null = null;

let publicKey = subjectNumber;
while (loopSize1 === null || loopSize2 === null) {
  if (publicKey === publicKey1) {
    loopSize1 = loopSize;
  }
  if (publicKey === publicKey2) {
    loopSize2 = loopSize;
  }
  loopSize++;
  publicKey *= subjectNumber;
  publicKey %= modulo;
}

console.log(loopSize1, loopSize2);

let result = publicKey1;
for (let i = 1; i < loopSize2; i++) {
  result *= publicKey1;
  result %= modulo;
}

// 7022834 < x
// 9714832
console.log(result);
