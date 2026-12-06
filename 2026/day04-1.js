const FS = require("node:fs");

const lines = FS.readFileSync("day04-input.txt", "utf-8");
const data = lines
  .split("\n")
  .filter((s) => s.length)
  .map((s) => s.split(""));

let count = 0;

for (const pattern of data) {
  for (let split = 1; split <= pattern.length; split++) {
    let ok = true;
    for (let j = 0; j < split; j++) {
      const v = pattern
        .filter((d, index) => index % split == j && d != "?")
        .filter((v, i, a) => a.indexOf(v) === i);
      if (v.length > 1) {
        ok = false;
        break;
      }
    }
    if (ok) {
      count += split;
      console.log("sp", split);
      break;
    }
  }
}

console.log(count);
