const myArr = ["AB", "CD", "ED"];

const mapped = myArr.map((value, index, arr) => value + "#" + index);
console.log(mapped);

function manualMap(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }
    return result;
}

const manualMapped = manualMap(myArr, (value, index, arr) => value + "#" + index);
console.log(manualMapped);