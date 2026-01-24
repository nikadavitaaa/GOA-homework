const numbersArr = [12, 15, 17, 12, 15, 36, 23, 6, 2, 6];

const sum = numbersArr.reduce((acc, num) => acc + num, 0);
console.log(sum); // 144

const product = numbersArr.reduce((acc, num) => acc * num, 1);
console.log(product); // 1185408000

function manualReduce(array, callback, initialValue) {
    let accumulator = initialValue;
    for (let i = 0; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }
    return accumulator;
}

const manualSum = manualReduce(numbersArr, (acc, num) => acc + num, 0);
console.log(manualSum);

const manualProduct = manualReduce(numbersArr, (acc, num) => acc * num, 1);
console.log(manualProduct);
