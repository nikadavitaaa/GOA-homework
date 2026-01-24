function Student(name, age, grade, active) {
    this.name = name;
    this.age = age;
    this.grade = grade;
    this.active = active;

    this.promote = function () {
        this.grade++;
        console.log(`${this.name} was promoted to grade ${this.grade}`);
    };
}

const student1 = new Student("Nika", 15, 9, true);
const student2 = new Student("Luka", 16, 10, true);
const student3 = new Student("Ana", 14, 8, false);

student1.promote();
student2.promote();
student3.promote();

console.log(student1);
console.log(student2);
console.log(student3);
