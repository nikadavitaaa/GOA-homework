const numArr = [10, 25, 50, 60, 80, 100, 30, 75];

const result = numArr
    .filter(num => num > 50)
    .map(num => num / 2);

console.log(result);