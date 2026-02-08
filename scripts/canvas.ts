import type { Position } from "./typesAndConstants.js";
import { colorMap } from "./typesAndConstants.js";

export function createCanvas() {
  const canvas: HTMLCanvasElement = document.createElement("canvas");
  canvas.width = 500;
  canvas.height = 500;

  var startPos: Position = {
    x: 0,
    y: 0
  }

  var drawOn: Boolean = false;


  const ctx: CanvasRenderingContext2D
    = canvas.getContext("2d") as CanvasRenderingContext2D;

  ctx.fillStyle = "blue";
  ctx.fillRect(0, 0, 500, 500);
  ctx.fillStyle = "black";

  const body: HTMLElement = document.body;
  body.appendChild(canvas);

  canvas.addEventListener('mousedown', (event: MouseEvent) => {
    drawOn = true;
    startPos = getMousePos(event);
  });

  canvas.addEventListener('mouseup', () => drawOn = false);

  canvas.addEventListener('mousemove', onMouseMove)

  function getMousePos(event: MouseEvent) {
    const rect: DOMRect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    }
  }

  function onMouseMove(event: MouseEvent) {
    if (drawOn) {
      let mousePos: Position = getMousePos(event);
      ctx.moveTo(startPos.x, startPos.y);
      ctx.lineTo(mousePos.x, mousePos.y);
      ctx.stroke();
      startPos = mousePos;
    }
  }
  return { canvas, ctx }
}

export function createColorArray(x: number, y: number) {
  const myArray: number[][] = new Array(y).fill(new Array(x).fill(0));
  return myArray;
}

export function drawColorArray(ctx: CanvasRenderingContext2D, arr: number[][]) {
  for (let y = 0; y < arr.length; y++) {
    const row = arr[y]!;
    for (let x = 0; x < row.length; x++) {
      ctx.fillStyle = colorMap.get(row[x]!) ?? "black";
      ctx.fillRect(x, y, 1, 1);
    }
  }
}







