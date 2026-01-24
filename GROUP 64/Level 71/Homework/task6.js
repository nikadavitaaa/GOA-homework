function manualSlice(list, start, end) {
    const result = [];

    for (let num = start; num < end && num < list.length; num++) {
        result.push(list[num]);
    }

    return result;
}

const nums = [10, 20, 30, 40, 50];
console.log(manualSlice(nums, 1, 4));
console.log(manualSlice(nums, 2, 5));
console.log(manualSlice(nums, 0, 3));

console.log(nums);