nextBtn = document.getElementById("next")
prevBtn = document.getElementById("prev")
var images = [
    "http://www.sololearn.com/uploads/slider/1.jpg",
    "http://www.sololearn.com/uploads/slider/2.jpg",
    "http://www.sololearn.com/uploads/slider/3.jpg"
];


const slider = document.getElementById("slider-img");

let index = 0;

nextBtn.addEventListener("click", function () {
    index++;
    if (index > images.length) {
        index = 0;
    }
    slider.src = images[index];
});

prevBtn.addEventListener("click", function () {
    index--;
    if (index < 0) {
        index = images.length - 1;
    }
    slider.src = images[index];
});
