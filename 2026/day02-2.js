const FS = require("node:fs");

const sequence = "roygbvroygbv".split("");

// const input = "roygbvroygbvroygbv".split("");
const input =
  "ogovovbbvooobbvorgogbgvrovgogvgvrgvggvrgvbrbvvgroooooooovvgrvgvggoboobgggobrvgooogggoogobbvogggobvovoggvgogvrogrogobbboggvogooggogobogvggbvgovoobgvggoooobrrrorovggoorgogggooovooogvbvgrgrgrobovrgvggbbborgvgbvogovvogvvvvogvvrorbgvbvvgbrvrgobvbvvoogvbvvvvrovrggvbvobgovgogovovbbggrrggvvvggggggovgbrgoogbrrgoooorvgvgbgorrogobbobrgvbogovgogrgvgovrovogvovgoorobrovbbgoggvvgorvoorogggooogovrbroogobrovvgggrobrvvoogrvgoogvgoggoobogovvggvvbogbgboooogrogoovogrovgoggogvbovogvooobvggggrobgovrgggovogogggobggbovrobrgovobggvgrvovobgvvbgvrvbvoovogvogobvgrgovogvooggbovobvggvorrgvrgovogrvbgogvvbbrbovrrovgvgbovggrbgrgborgbvovoobovgboogroogrvrgobogrbvoovggoogvoovvovgbovgogobgvvvrbgbgrvgoooovorvvbbrrroobogogvbvgbvooggrgvvggvrvrorbvgvooggrbbrogbovvbgoggovvgobobrbvgvoboggbgogovgoobvvgooooobovoobvgrbgroggorovvgoggogvororvggbrrbbvrvorogoorvrgorbrvrgrgboovvoroorrvrrgogooogvvgbvgogorrggbgogobgboooogrvovbvoooggvvrgobroogovvrgoggvrgoooogroovogrbvgoobggggobgvgovgvovbvgorgobgvrggbgboggooorvvoobobvggbgogorbvvrvovgggrg".split(
    "",
  );

const reverseSequence = "rvbgyo".split("");

const newInput = [];
for (const c of reverseSequence) {
  const m = input.filter((d) => d == c);
  newInput.push(...m);
}
let counter = 0;
let lastIndex = 1;
for (const c of newInput) {
  const index = sequence.slice(lastIndex).indexOf(c);
  counter += index + 1;
  lastIndex = (lastIndex + (index + 1)) % 6;
}

console.log(counter);
