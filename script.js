const body = document.querySelector("body");
const container = document.querySelector(".container");

// btns and selection
const resetBtn = document.querySelector(".reset-btn");
const canvasSize = document.querySelector(".canvas-size");
let size;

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
      if (!size) {
        alert("Please select canvas size!");
        break;
      }
      isKeyDpressed = true;
      container.classList.add("cursor-pen");
      size = canvasSize.value;
      break;
    case "KeyE":
      size = canvasSize.value;
      if (!size) {
        alert("Please select canvas size!");
        break;
      }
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

container.addEventListener("mousemove", (e) => {
  if (e.target.matches(".cells")) {
    if (isKeyDpressed) {
      e.target.classList.add("colored");
    } else if (isKeyEpressed) {
      e.target.classList.remove("colored");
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

const removeCanvas = () => {
  const rows = document.querySelectorAll(".rows");
  rows.forEach((row) => {
    row.remove();
  });
};

const eraseAllColored = () => {
  const colored = document.querySelectorAll(".colored");
  colored.forEach((cell) => cell.classList.remove("colored"));
};

resetBtn.addEventListener("click", () => {
  eraseAllColored();
});

canvasSize.addEventListener("change", (e) => {
  size = canvasSize.value;
  if (size) {
    removeCanvas();
    createCanvas(size);
  }
});
