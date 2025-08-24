const getRandomInt = (numberUpTo) =>
  Math.floor(Math.random() * (numberUpTo + 1));
const getRandomRGB = () =>
  `rgb(${getRandomInt(255)}, ${getRandomInt(255)}, ${getRandomInt(255)})`;

const result = getRandomRGB();

console.log(result);
