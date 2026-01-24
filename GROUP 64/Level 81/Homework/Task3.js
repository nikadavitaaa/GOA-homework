const passwords = ["pass123", "qwerty", "abc321"];

let [first, second, third] = passwords;
console.log(first);
console.log(second);
console.log(third);

passwords.push("secret007");

let [one, two, ...rest] = passwords;
console.log(one);
console.log(two);
console.log(rest);
