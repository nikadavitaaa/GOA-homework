const names = ['John', 'Jane', 'Mike', 'Anna'];

const lengthsMap = names.map(name => name.length);
console.log(lengthsMap);

function manualMap(array, callback) {
    const result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(callback(array[i], i, array));
    }
    return result;
}

const lengthsManual = manualMap(names, name => name.length);
console.log(lengthsManual);

const totalLength = lengthsMap.reduce((acc, cur) => acc + cur, 0);
console.log(totalLength);

function manualReduce(array, callback, initialValue) {
    let acc = initialValue;
    for (let i = 0; i < array.length; i++) {
        acc = callback(acc, array[i], i, array);
    }
    return acc;
}

const totalLengthManual = manualReduce(lengthsManual, (acc, cur) => acc + cur, 0);
console.log(totalLengthManual);
