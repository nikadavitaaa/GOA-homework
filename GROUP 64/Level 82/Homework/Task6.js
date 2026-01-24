const numbersArr = [12, 15, 17, 12, 15, 36, 23, 6, 2, 6];

const evenNumbers = numbersArr.filter(num => num % 2 === 0);
console.log(evenNumbers);

function manualFilter(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }
    }
    return result;
}

const manualEvenNumbers = manualFilter(numbersArr, num => num % 2 === 0);
console.log(manualEvenNumbers);
