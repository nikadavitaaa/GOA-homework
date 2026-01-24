function manualReverse(list) {
    const reversed = [];

    for (let num = list.length - 1; num >= 0; num--) {
        reversed.push(list[num]);
    }
    return reversed;
}

const nums = [1, 2, 3, 4, 5];
console.log(manualReverse(nums));

const fruits = ["apple", "banana", "orange"];
console.log(manualReverse(fruits));

console.log(fruits);
