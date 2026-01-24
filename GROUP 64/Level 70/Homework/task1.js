const numbers = [];

for (let num = 0; num <= 10; num++) {
    const obj = {
        value: num,
        type: num % 2 === 0 ? "even" : "odd"
    };

    numbers.push(obj);
}

console.log(numbers);
