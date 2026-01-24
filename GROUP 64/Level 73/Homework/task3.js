let time = 10;

const countdown = setInterval(function () {
    console.log(time);
    time--;

    if (time < 0) {
        clearInterval(countdown);
        console.log("Time up");
    }
}, 1000);