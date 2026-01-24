const numbers = [1, 2, 3, 4, 5, 2, 3, 7, 8];

const squaredNums = numbers.map(num => num * num);
console.log(squaredNums);

const numsPlusFive = numbers.map(num => num + 5);
console.log(numsPlusFive);

const evenNums = numbers.filter(num => num % 2 === 0);
console.log(evenNums);

const uniqueNums = numbers.filter((num, index, array) => {
    return array.indexOf(num) === array.lastIndexOf(num);
});
console.log(uniqueNums);
