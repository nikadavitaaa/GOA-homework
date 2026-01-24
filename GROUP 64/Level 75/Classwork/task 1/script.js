// Scope - მნიშვნელობების ხელმისაწვდომობა
function outer() {
    let x = 10;

    function inner() {
        console.log(x);
    }

    inner();
}
outer();

// Hoisting - 
console.log(a);
var a = 5;

// var - გლობალური ცვლადი
if (true) {
    var x = 10;
}
console.log(x); // 10

// let - "ბლოკ" scope
if (true) {
    let y = 20;
}
console.log(y);
