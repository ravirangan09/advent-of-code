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

function isSquare(row, col, ss) {
  const a = [
    data[row][col],
    data[row][col + ss],
    data[row + ss][col],
    data[row + ss][col + ss],
  ];
  return a.every((v) => v == "#") ? 1 : 0;
}

function countSquares(ss) {
  let counter = 0;
  for (let row = 0; row < rowCount - ss; row++) {
    for (let col = 0; col < colCount - ss; col++) {
      counter += isSquare(row, col, ss);
    }
  }
  return counter;
}
