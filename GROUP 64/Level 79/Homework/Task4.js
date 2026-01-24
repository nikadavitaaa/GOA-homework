const user = {
    name: "Luka",
    level: 5,
    score: 190
};

// for, in გამოიყენება ობიექტის ყველა key-ის გადასავლელად
// ის გადადის თითოეულ თვისებაზე (property) ობიექტში ერთის მეორის შემდეგ
for (let key in user) {
    console.log(`${key}: ${user[key]}`);
}
