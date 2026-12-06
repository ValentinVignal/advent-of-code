import { readFileSync } from "fs";
import * as path from "path";

const textInput = readFileSync(path.join(__dirname, "input.txt"), "utf-8");

const input = textInput
  .split("\n")
  .filter(Boolean)
  .map((line) => {
    const [fromString, toStrings] = line.split("-");
    const from = parseInt(fromString);
    const tos = toStrings.split(",").map(Number);
    return {
      from,
      tos,
    };
  });

let links = new Map<number, Set<number>>();

for (const link of input) {
  if (!links.has(link.from)) {
    links.set(link.from, new Set<number>());
  }
  for (const to of link.tos) {
    if (!links.has(to)) {
      links.set(to, new Set<number>());
    }
    links.get(link.from)!.add(to);
    links.get(to)!.add(link.from);
  }
}

while (links.size > 1) {
  const linksToRemove = new Set<number>();

  for (const [id, connections] of links) {
    if (connections.size < 4) {
      linksToRemove.add(id);
    }
  }

  const newLinks = new Map<number, Set<number>>();
  for (const [id, connections] of links) {
    if (linksToRemove.has(id)) continue;
    newLinks.set(
      id,
      new Set([...connections].filter((id) => !linksToRemove.has(id))),
    );
  }
  links = newLinks;
}

const result = links.keys().next().value!;

console.log(result); // 256
