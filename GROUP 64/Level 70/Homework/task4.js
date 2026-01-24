function Car(brand, model, year, mileage) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.mileage = mileage;

    this.drive = function () {
        this.mileage += 100;
        console.log(`${this.brand} ${this.model} mileage: ${this.mileage}`);
    };
}

const car1 = new Car("BMW", "M5", 2018, 50000);
const car2 = new Car("Mercedes", "C63", 2020, 30000);
const car3 = new Car("Toyota", "Supra", 2019, 45000);

car1.drive();
car1.drive();

car2.drive();
car2.drive();

car3.drive();
car3.drive();

