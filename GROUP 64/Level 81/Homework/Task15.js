class Bike {
    constructor(brand, speed = 0) {
        this.brand = brand;
        this.speed = speed;
    }

    displaySpeed() {
        console.log(`${this.brand} speed: ${this.speed} km/h`);
    }
}

class SpeedBike extends Bike {
    increaseSpeed(amount) {
        this.speed += amount;
    }
}

const bike = new SpeedBike("Yamaha", 50);
bike.displaySpeed();
bike.increaseSpeed(20);
bike.displaySpeed();
