class WashingMachine {
    constructor(brand) {
        this.brand = brand;
    }

    start() {
        console.log(`${this.brand} washing machine started`);
    }
}

class SmartWashingMachine extends WashingMachine {
    quickWash() {
        console.log(`${this.brand} is doing a quick wash`);
    }
}

const machine = new SmartWashingMachine("LG");
machine.start();
machine.quickWash();
