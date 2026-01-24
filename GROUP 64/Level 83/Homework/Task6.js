const weatherIsGood = true;

const weatherCheck = new Promise((resolve, reject) => {
    setTimeout(() => {
        if (weatherIsGood) {
            resolve("ამინდი კარგია, გასეირნება შემიძლია");
        } else {
            reject("ამინდი ცუდია, ვერ გავდივარ");
        }
    }, 2000);
});

weatherCheck
    .then(message => console.log(message))
    .catch(error => console.log(error));
