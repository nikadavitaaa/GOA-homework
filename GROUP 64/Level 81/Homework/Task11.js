class Car {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }

    displayInfo() {
        console.log(`Car: ${this.brand} ${this.model}`);
    }
}

class ElectricCar extends Car {
    constructor(brand, model, batteryLevel) {
        super(brand, model);
        this.batteryLevel = batteryLevel;
    }

    displayInfo() {
        console.log(`Electric Car: ${this.brand} ${this.model}, Battery: ${this.batteryLevel}%`);
    }
}

const tesla = new ElectricCar("Tesla", "Model 3", 80);
tesla.displayInfo();
