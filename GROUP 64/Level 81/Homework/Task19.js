const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020
};

const newCar = { ...car, model: "Camry" };

console.log(car);
console.log(newCar);
