import { createCanvas } from "./canvas.js"
import { createColorArray } from "./canvas.js";
import { drawColorArray } from "./canvas.js";
var count: number = 0;

const mainDiv: HTMLDivElement = document.createElement("div");
mainDiv.id = "mainDiv"

const body: HTMLElement = document.body;
body.appendChild(mainDiv);

const myButton: HTMLButtonElement = document.createElement("button");
myButton.id = "myButton";
myButton.innerText = "Button";
mainDiv.appendChild(myButton);

myButton.addEventListener("click", () => {
  let text = document.createElement("p");
  text.innerText = `Text number ${incrementCount()}`;
  mainDiv.appendChild(text);
}
);

var incrementCount = (): number => {
  return ++count;
}

var { canvas, ctx } = createCanvas();
var testArray = createColorArray(100, 50);
drawColorArray(ctx, testArray);
