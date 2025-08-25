const body = document.querySelector("body");
const container = document.querySelector(".container");

// btns and selection
const resetBtn = document.querySelector("#reset-btn");
const canvasSize = document.querySelector("#canvas-size");
const form = document.querySelector("#coloring-mode");

body.addEventListener("keydown", (e) => {
  if (e.code === "KeyD" || e.code === "KeyE") {
    container.focus();
  }
});

let isKeyDpressed = false;
let isKeyEpressed = false;

container.addEventListener("keydown", (e) => {
  switch (e.code) {
    case "KeyD":
      isKeyDpressed = true;
      container.classList.add("cursor-pen");
      break;
    case "KeyE":
      isKeyEpressed = true;
      container.classList.add("cursor-eraser");
      break;
  }
});

container.addEventListener("keyup", (e) => {
  switch (e.code) {
    case "KeyD":
      isKeyDpressed = false;
      container.classList.remove("cursor-pen");
      break;
    case "KeyE":
      isKeyEpressed = false;
      container.classList.remove("cursor-eraser");
      break;
  }
});

const getRandomInt = (numberUpTo) =>
  Math.floor(Math.random() * (numberUpTo + 1));

const getRandomRGB = () =>
  `rgb(${getRandomInt(255)}, ${getRandomInt(255)}, ${getRandomInt(255)})`;
function extractNumbers(str) {
  return str.match(/\d+(\.\d+)?/g).map(Number);
}

const darkenRGBsteps = (steps, cssRGBstr) => {
  const shadeAdjuster = Math.ceil(255 / steps);
  const rgbArr = extractNumbers(cssRGBstr);
  const r = rgbArr[0] - shadeAdjuster < 0 ? 0 : rgbArr[0] - shadeAdjuster;
  const g = rgbArr[1] - shadeAdjuster < 0 ? 0 : rgbArr[1] - shadeAdjuster;
  const b = rgbArr[2] - shadeAdjuster < 0 ? 0 : rgbArr[2] - shadeAdjuster;
  return `rgb(${r}, ${g}, ${b})`;
};

container.addEventListener("mouseover", (e) => {
  const coloringMode = form.elements.coloring.value;
  if (e.target.matches(".cells")) {
    if (isKeyDpressed) {
      let color;
      switch (coloringMode) {
        case "black":
          color = "rgb(0, 0, 0)";
          break;
        case "multi-color":
          color = getRandomRGB();
          break;
        case "black-shade":
          color =
            e.target.style.backgroundColor === ""
              ? "rgb(255, 255, 255)"
              : darkenRGBsteps(10, e.target.style.backgroundColor);
      }
      e.target.style.backgroundColor = color;
    } else if (isKeyEpressed) {
      e.target.style.backgroundColor = "";
    }
  }
});

const createCanvas = (size) => {
  for (let i = 0; i < size; i++) {
    const rows = document.createElement("div");
    rows.classList.add("rows");
    container.appendChild(rows);

    for (let i = 0; i < size; i++) {
      const cells = document.createElement("div");
      cells.classList.add("cells");
      rows.appendChild(cells);
    }
  }
};

let size = canvasSize.value;
createCanvas(size);

const removeCanvas = () => {
  const rows = document.querySelectorAll(".rows");
  rows.forEach((row) => {
    row.remove();
  });
};

const eraseAllColored = () => {
  const colored = document.querySelectorAll(".cells");
  colored.forEach((cell) => (cell.style.backgroundColor = ""));
};

resetBtn.addEventListener("click", () => {
  eraseAllColored();
});

canvasSize.addEventListener("change", (e) => {
  let size = canvasSize.value;
  if (size) {
    removeCanvas();
    createCanvas(size);
  }
});
