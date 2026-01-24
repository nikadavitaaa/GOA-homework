function manualMap(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }
    return result;
}
console.log("manualMap squard:", manualMap(numbers, num => num * num));
console.log("manualMap +5:", manualMap(numbers, num => num + 5));

function manualFilter(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }
    }
    return result;
}
console.log("manualFilter evens:", manualFilter(numbers, num => num % 2 === 0));
console.log("manualFilter >3:", manualFilter(numbers, num => num > 3));


const numbers = [1, 2, 3, 4, 5, 6];
