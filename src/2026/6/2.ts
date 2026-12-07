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

// Find a corner.
let topLeftCorner: number;
for (const [id, connections] of links) {
  if (connections.size === 2) {
    topLeftCorner = id;
    break;
  }
}

type XY = { x: number; y: number };
const positions = new Map<number, XY>();

positions.set(topLeftCorner!, { x: 0, y: 0 });

// Set the first neighbour to the right and the second one at the bottom.

const topLeftCornerNeighbours = [...links.get(topLeftCorner!)!];
positions.set(topLeftCornerNeighbours[0], { x: 1, y: 0 }); // Right.
positions.set(topLeftCornerNeighbours[1], { x: 0, y: 1 }); // Bottom.

let topEdge = topLeftCornerNeighbours[0];

let goingHorizontally = true;
// While we can we insert growing diagonals.
outer: while (true) {
  // Insert the new top edge.

  const newTopEdge = [...links.get(topEdge)!].filter(
    (id) => !positions.has(id) && links.get(id)!.size <= 3,
  )[0];
  if (!newTopEdge) {
    break outer;
  }
  const currentTopEdgePosition = positions.get(topEdge)!;
  const newTopEdgePosition: XY = {
    x: currentTopEdgePosition.x + (goingHorizontally ? 1 : 0),
    y: currentTopEdgePosition.y + (goingHorizontally ? 0 : 1),
  };
  positions.set(newTopEdge, newTopEdgePosition);

  let topTile: number;
  if (goingHorizontally) {
    topTile = topEdge;
  } else {
    topTile = [...links.get(newTopEdge)!].filter(
      (id) => id !== topEdge && positions.has(id),
    )[0];
  }
  if (links.get(newTopEdge)!.size === 2) {
    goingHorizontally = false;
  }
  inner: while (true) {
    // find the next tile to put, which is below the top tile.
    /*
     topEdge: 4
     nextTopEdge: 5
     topTile: c
     to place: *

     1 2 3 4 5
     a b c d
     z y *
     9 
    */
    const toPlace = [...links.get(topTile)!].filter(
      (id) => !positions.has(id),
    )[0];
    if (!toPlace) break inner;
    const topTilePosition = positions.get(topTile)!;
    const toPlacePosition: XY = {
      x: topTilePosition.x,
      y: topTilePosition.y + 1,
    };
    positions.set(toPlace, toPlacePosition);

    const toPlaceLinks = links.get(toPlace)!;
    if (toPlaceLinks.size < 4) break inner;
    topTile = [...toPlaceLinks].filter((id) => {
      // It has be positioned before.
      return positions.has(id) && id !== topTile;
    })[0];
  }

  // Set a new topEdge
  topEdge = newTopEdge;
}

// We now filled half of the square.

/*
 # # # # # # 
 # # # # # .
 # # # # . .
 # # # . . .
 # # . . . .
 # . . . . .
*/

const knownPoints = [1, 2, 3] as const;

/** A */
const computedCoordinates = knownPoints.map((id) => positions.get(id)!);
/** B */
const realCoordinated: XY[] = [
  { x: 47, y: 30 },
  { x: 29, y: 59 },
  { x: 56, y: 35 },
];

const addXY = (a: XY, b: XY): XY => {
  return {
    x: a.x + b.x,
    y: a.x + b.y,
  };
};

const multiplyMXY = (m: number, x: XY): XY => {
  return {
    x: m * x.x,
    y: m * x.y,
  };
};

const multiplyXY = (a: XY, b: XY): XY => {
  return {
    x: a.x * b.x,
    y: a.y * b.y,
  };
};

const delta = addXY(
  realCoordinated[0],
  multiplyMXY(-1, computedCoordinates[0]),
);
const m: XY = {
  x:
    Math.sign(computedCoordinates[0].x - computedCoordinates[1].x) *
    Math.sign(realCoordinated[0].x - realCoordinated[1].x),
  y:
    Math.sign(computedCoordinates[0].y - computedCoordinates[1].y) *
    Math.sign(realCoordinated[0].y - realCoordinated[1].y),
};

const fromComputedToReal = (x: XY): XY => {
  return addXY(
    realCoordinated[0],
    multiplyXY(addXY(x, multiplyMXY(-1, computedCoordinates[0])), m),
  );
};

const deltaCoordinates = computedCoordinates.map(fromComputedToReal);

console.log("computed", computedCoordinates);
console.log("real", realCoordinated);
console.log("delta", delta);
console.log("new", deltaCoordinates);

// We want to solve AX = B;
type Vector = number[];
type Matrix = Vector[];

const affineFrom3Points = (src: XY[], dst: XY[]): ((x: XY) => XY) => {
  // Solve M · [a b c]^T = X'  and  M · [d e f]^T = Y'
  const M = src.map((p) => [p.x, p.y, 1]);
  const solve3 = (A: Matrix, v: Vector) => {
    // Cramer's rule
    const det = (m: Matrix) =>
      m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
      m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
      m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    const D = det(A);
    if (Math.abs(D) < 1e-12) throw new Error("Source points are collinear");
    return [0, 1, 2].map(
      (i) =>
        det(A.map((row, r) => row.map((val, c) => (c === i ? v[r] : val)))) / D,
    );
  };
  const [a, b, c] = solve3(
    M,
    dst.map((p) => p.x),
  );
  const [d, e, f] = solve3(
    M,
    dst.map((p) => p.y),
  );
  return ({ x, y }) => ({ x: a * x + b * y + c, y: d * x + e * y + f });
};

const transform = affineFrom3Points(computedCoordinates, realCoordinated);

console.log("new2", computedCoordinates.map(transform));

const result = transform(positions.get(2026)!);

console.log(result); // 36,57
