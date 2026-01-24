function calcSum(first, ...numbers) {
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    console.log("First number:", first);
    console.log("Sum of the rest:", sum);
}

calcSum(5, 10, 15, 20);
