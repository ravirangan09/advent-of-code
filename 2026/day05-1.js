const FS = require("node:fs");

const lines = FS.readFileSync("day05-input.txt", "utf-8");
const data = lines
  .split("\n")
  .filter((s) => s.length)
  .map((str) => str.split(" "));

const keys = data[0];

function generatePermutations(count, presses) {
  const result = [];

  function generate(current) {
    if (current.length === presses) {
      result.push(current);
      return;
    }

    for (let i = 0; i < count; i++) {
      generate([...current, i]);
    }
  }

  generate([]);
  return result;
}

function applyKey(key, value) {
  let r = /^\[(\d)\]$/;
  let m = key.match(r);
  if (m) {
    return value == 0 ? parseInt(m[1]) : parseInt(value.toString() + m[1]);
  }
  // case mul
  r = /^\[\*(\d)\]$/;
  m = key.match(r);
  if (m) {
    return value == 0 ? 0 : value * parseInt(m[1]);
  }
  // case div
  r = /^\[\/(\d)\]$/;
  m = key.match(r);
  if (m) {
    return value == 0 ? 0 : Math.floor(value / parseInt(m[1]));
  }

  // case oct
  r = /^\[oct\]$/;
  m = key.match(r);
  if (m) {
    return value == 0 ? 0 : parseInt(value.toString(8));
  }

  // case bksp
  r = /^\[bksp\]$/;
  m = key.match(r);
  if (m) {
    return value < 10 ? 0 : Math.floor(value / 10);
  }

  // case a->b
  r = /^\[(\d)->(\d)\]$/;
  m = key.match(r);
  if (m) {
    return parseInt(value.toString().replaceAll(m[1], m[2]));
  }
  return 0;
}

const values = new Set();
for (let i = 1; i <= 3; i++) {
  const perms = generatePermutations(keys.length, i);
  for (const seq of perms) {
    let value = 0;
    for (const ki of seq) {
      value = applyKey(keys[ki], value);
    }
    values.add(value);
  }
}

console.log(values);

console.log(Array.from(values).reduce((a, v) => a + v, 0));
// console.log(result.length); // 216
// console.log(result);
