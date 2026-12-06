const FS = require("node:fs");

const lines = FS.readFileSync("day06-input.txt", "utf-8");
const data = lines
  .split("\n")
  .filter((s) => s.length)
  .map((str) => str.split(","));

const network = new Map();
for (const nc of data) {
  const [sid, eid] = nc[0].split("-");
  if (!network.has(sid)) network.set(sid, new Set());
  if (!network.has(eid)) network.set(eid, new Set());
  network.get(sid).add(eid);
  network.get(eid).add(sid);
  for (let i = 1; i < nc.length; i++) {
    const eid = nc[i];
    if (!network.has(eid)) network.set(eid, new Set());
    network.get(sid).add(eid);
    network.get(eid).add(sid);
  }
}

//chatgpt bfs help
function findCenterNode() {
  // Four corners have exactly 2 connections
  const corners = [];
  for (const n of network) {
    if (n[1].size == 2) corners.push(n);
  }
  console.log(corners);

  if (corners.length !== 4) {
    throw new Error(`Expected 4 corners, found ${corners.length}`);
  }

  // Minimum distance from any corner to every node
  const minDist = new Map();

  for (const corner of corners) {
    const queue = [corner[0]];
    const visited = new Map([[corner[0], 0]]);

    for (let i = 0; i < queue.length; i++) {
      const id = queue[i];
      const dist = visited.get(id);

      minDist.set(id, Math.min(minDist.get(id) ?? Infinity, dist));

      for (const next of network.get(id)) {
        if (!visited.has(next)) {
          visited.set(next, dist + 1);
          queue.push(next);
        }
      }
    }
  }

  // Node furthest from its nearest corner
  let centerId;
  let maxDist = -1;

  for (const [id, dist] of minDist) {
    if (dist > maxDist) {
      maxDist = dist;
      centerId = id;
    }
  }

  return {
    centerId,
    center: network.get(centerId),
    distance: maxDist,
  };
}

console.log(findCenterNode());
