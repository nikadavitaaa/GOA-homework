const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const combinedSpread = [...arr1, ...arr2];
console.log(combinedSpread);

const combinedDirect = [arr1, arr2];
console.log(combinedDirect);
