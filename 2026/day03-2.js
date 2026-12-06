const FS = require("node:fs");

const lines = FS.readFileSync("day03-input.txt", "utf-8");
const data = lines
  .split("\n")
  .map((str) => str.split(""))
  .filter((a) => a.length);

const colCount = data[0].length;
const rowCount = data.length;

console.log(rowCount, colCount);

let counter = 0;
//square size
for (let ss = 1; ss < colCount; ss++) counter += countSquares(ss);

console.log(counter);

function isSquare(sq) {
  const a = [
    data[sq[0][0]][sq[0][1]],
    data[sq[1][0]][sq[1][1]],
    data[sq[2][0]][sq[2][1]],
    data[sq[3][0]][sq[3][1]],
  ];
  return a.every((v) => v == "#") ? 1 : 0;
}

function getSquares(row, col, ss) {
  const squares = [];
  squares.push([
    [row, col],
    [row, col + ss],
    [row + ss, col],
    [row + ss, col + ss],
  ]);
  if (ss == 1) return squares;
  for (let i = 1; i < ss; i++) {
    squares.push([
      [row, col + i],
      [row + ss - i, col],
      [row + i, col + ss],
      [row + ss, col + ss - i],
    ]);
  }
  return squares;
}

function countSquares(ss) {
  let counter = 0;
  for (let row = 0; row < rowCount - ss; row++) {
    for (let col = 0; col < colCount - ss; col++) {
      const squares = getSquares(row, col, ss);
      for (const sq of squares) counter += isSquare(sq);
    }
  }
  return counter;
}
