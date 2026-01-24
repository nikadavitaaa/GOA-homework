function Employee(name, position, salary, active) {
    this.name = name;
    this.position = position;
    this.salary = salary;
    this.active = active;

    this.raiseSalary = function () {
        this.salary = this.salary * 1.10;
        console.log(`${this.name} new salary: ${this.salary}`);
    };
}

const employees = [
    new Employee("Nika", "Manager", 2000, true),
    new Employee("Luka", "Developer", 2500, true),
    new Employee("Misha Andguladze", "Designer", 1800, false)
];

for (let num = 0; num < employees.length; num++) {
    employees[num].raiseSalary();
}

console.log(employees);