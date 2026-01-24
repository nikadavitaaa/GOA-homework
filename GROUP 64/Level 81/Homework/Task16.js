class Student {
    constructor(name, score) {
        this.name = name;
        this.score = score;
    }
}

class RankedStudent extends Student {
    constructor(name, score, rank) {
        super(name, score);
        this.rank = rank;
    }

    static sortStudents(students) {
        return students.sort((a, b) => b.score - a.score);
    }
}

const s1 = new RankedStudent("Luka", 90, 1);
const s2 = new RankedStudent("Nika", 85, 2);
const s3 = new RankedStudent("Tiko", 95, 3);

const students = [s1, s2, s3];
const sortedStudents = RankedStudent.sortStudents(students);

console.log(sortedStudents.map(s => `${s.name}: ${s.score}`));
