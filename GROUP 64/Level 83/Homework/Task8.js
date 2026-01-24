const simulateLoading = new Promise((resolve, reject) => {
    setTimeout(() => {
        const success = true;
        if (success) {
            resolve("მონაცემები ჩაიტვირთა");
        } else {
            reject("ჩატვირთვა ვერ მოხერხდა");
        }
    }, 1500);
});

simulateLoading
    .then(message => console.log(message))
    .catch(error => console.log(error));
