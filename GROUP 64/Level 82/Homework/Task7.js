const fruits = ['apple', 'banana', 'orange'];

fruits.forEach((value, index, arr) => {
    console.log(value.toUpperCase());
});

function manualForEach(array, callback) {
    for (let i = 0; i < array.length; i++) {
        callback(array[i], i, array);
    }
}

manualForEach(fruits, (value, index, arr) => {
    console.log(value.toUpperCase());
});
