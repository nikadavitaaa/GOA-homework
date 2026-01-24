const studentsMap = new Map();

studentsMap.set("Nika", 95);
studentsMap.set("Ana", 88);
studentsMap.set("Luka", 72);
studentsMap.set("Mariam", 91);
studentsMap.set("Gio", 85);

console.log(studentsMap.get("Nika"));
console.log(studentsMap.has("Luka"));

studentsMap.delete("Gio");

console.log(studentsMap);
