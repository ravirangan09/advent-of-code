const FS = require("node:fs");

const data = FS.readFileSync("day01-input.txt", "utf-8");
const rows = data
  .split("\n")
  .filter((a) => a.length)
  .map((as) => parseInt(as));

const counter = new Map();
for (const d of rows) {
  if (!counter.has(d)) counter.set(d, 0);
  counter.set(d, counter.get(d) + 1);
}
const arr = Array.from(counter)
  .sort((a, b) => a[1] - b[1])
  .slice(0, 3);
console.log(arr[0][0] * arr[1][0] * arr[2][0]);
