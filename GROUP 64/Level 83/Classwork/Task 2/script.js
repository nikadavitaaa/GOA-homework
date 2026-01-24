let State = "pending";

const requestPromise = new Promise((resolve, reject) => {
    const internetRequest = true;
    setTimeout(() => {
        if (internetRequest) {
            resolve("request successful");
        } else {
            reject("connection failed");
        }
    }, 300);
});

const checker = setInterval(() => {
    if (State !== "pending") {
        clearInterval(checker);
    }
}, 500);
