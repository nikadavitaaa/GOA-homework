const box = document.getElementById('box');
const container = document.getElementById('container');

const maxX = container.clientWidth - box.offsetWidth;
const maxY = container.clientHeight - box.offsetHeight;

let x = 0;
let y = 0;

let direction = "right";

const step = 2;

const interval = setInterval(() => {
    if (direction === "right") {
        x += step;
        if (x >= maxX) direction = "down";
    } else if (direction === "down") {
        y += step;
        if (y >= maxY) direction = "left";
    } else if (direction === "left") {
        x -= step;
        if (x <= 0) direction = "up";
    } else if (direction === "up") {
        y -= step;
        if (y <= 0) direction = "right";
    }

    box.style.left = x + "px";
    box.style.top = y + "px";

}, 20);
