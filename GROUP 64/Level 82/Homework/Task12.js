const numArr = [1, 2, 3, 4, 5, 6, 7, 8];

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

const primesFilter = numArr.filter(isPrime);
console.log(primesFilter);

function manualFilter(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i], i, array)) {
            result.push(array[i]);
        }
    }
    return result;
}

const primesManual = manualFilter(numArr, isPrime);
console.log(primesManual);
