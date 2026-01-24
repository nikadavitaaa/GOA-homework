const arr = [1, 2, 3, 4];

// forEach – თითო ელემენტზე მოცემული პირობის შესრულება, არ აბრუნებს ახალ მასივს
arr.forEach(num => console.log(num));

// map – თითო ელემენტზე ფუნქციის გამოყენება და ახალი მასივის დაბრუნება
const doubled = arr.map(num => num * 2);
console.log(doubled);

// filter – ფილტრაცია, მხოლოდ შესაბამისი ელემენტების დაბრუნება ახალ მასივში
const even = arr.filter(num => num % 2 === 0);
console.log(even);

// reduce – მასივის შეკუმშვა ერთ მნიშვნელობად
const sum = arr.reduce((acc, num) => acc + num, 0);
console.log(sum);
