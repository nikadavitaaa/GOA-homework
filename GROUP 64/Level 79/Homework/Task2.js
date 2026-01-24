// var – ძველი ტიპის ცვლადია, აქვს function scope და შეიძლება ხელახლა გამოცხადება
var name = "Nika";

// let – თანამედროვე ცვლადია, აქვს block scope და შეიძლება მნიშვნელობის შეცვლა
let age = 18;

// const – მუდმივი ცვლადია, მნიშვნელობა ერთხელ ენიჭება და მერე ვეღარ იცვლება
// const-ს ვერ ვცვლით, რადგან ის ინახავს ფიქსირებულ მნიშვნელობას მეხსიერებაში
const country = "Georgia";

console.log(`My name is ${name}, I am ${age}, I live in ${country}`);
