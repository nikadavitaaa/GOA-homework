function manualIndexOf(value, list) {
    for (let num = 0; num < list.length; num++) {
        if (list[num] === value) {
            return num;
        }
    }
    return -1;
}

const fruits = ["apple", "banana", "orange"];

console.log(manualIndexOf("banana", fruits));
console.log(manualIndexOf("orange", fruits));
console.log(manualIndexOf("kiwi", fruits));