import { colorMap } from "./typesAndConstants.js";
export function createCanvas() {
    const canvas = document.createElement("canvas");
    canvas.width = 500;
    canvas.height = 500;
    var startPos = {
        x: 0,
        y: 0
    };
    var drawOn = false;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "blue";
    ctx.fillRect(0, 0, 500, 500);
    ctx.fillStyle = "black";
    const body = document.body;
    body.appendChild(canvas);
    canvas.addEventListener('mousedown', (event) => {
        drawOn = true;
        startPos = getMousePos(event);
    });
    canvas.addEventListener('mouseup', () => drawOn = false);
    canvas.addEventListener('mousemove', onMouseMove);
    function getMousePos(event) {
        const rect = canvas.getBoundingClientRect();
        return {
            x: event.clientX - rect.left,
            y: event.clientY - rect.top
        };
    }
    function onMouseMove(event) {
        if (drawOn) {
            let mousePos = getMousePos(event);
            ctx.moveTo(startPos.x, startPos.y);
            ctx.lineTo(mousePos.x, mousePos.y);
            ctx.stroke();
            startPos = mousePos;
        }
    }
    return { canvas, ctx };
}
export function createColorArray(x, y) {
    const myArray = new Array(y).fill(new Array(x).fill(0));
    return myArray;
}
export function drawColorArray(ctx, arr) {
    for (let y = 0; y < arr.length; y++) {
        const row = arr[y];
        for (let x = 0; x < row.length; x++) {
            ctx.fillStyle = colorMap.get(row[x]) ?? "black";
            ctx.fillRect(x, y, 1, 1);
        }
    }
}
//# sourceMappingURL=canvas.js.map