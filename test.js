const getRandomInt = (numberUpTo) =>
  Math.floor(Math.random() * (numberUpTo + 1));
const getRandomRGB = () =>
  `rgb(${getRandomInt(255)}, ${getRandomInt(255)}, ${getRandomInt(255)})`;

const result = getRandomRGB();

n = 255;
while (n > 0) {
  n -= 255 / 10;
  console.log(n);
}

str = "hsl(0, 10%, 100%)";

function extractNumbers(str) {
  return str.match(/\d+(\.\d+)?/g).map(Number);
}

console.log(getIntArr(str));
