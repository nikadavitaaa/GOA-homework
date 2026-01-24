// IndexOf - აბრუნებს ელემენტის პირველ ინდექსს, ხოლო თუ არ არის ელემენტი მასივში, აბრუნებს -1
const fruits = ["apple", "banana", "orange"];
console.log(fruits.indexOf("banana"));

const nums = [10, 20, 30, 20];
console.log(nums.indexOf(20));

const letters = ["a", "b", "c"];
console.log(letters.indexOf("x"));

// lastIndexOf - აბრუნებს ელემენტის ბოლო ინდექსს, ხოლო თუ არ არის ელემენტი მასივში, აბრუნებს -1
const nums1 = [10, 20, 30, 20];
console.log(nums.lastIndexOf(20));

const letters1 = ["a", "b", "c", "b"];
console.log(letters.lastIndexOf("b"));

const fruits1 = ["apple", "banana"];
console.log(fruits.lastIndexOf("orange"));

// Includes - ამოწმებს არის თუ არა მიტითებული ელემენტი სიმრავლეში და აბრუნებს მიღებული პასუხის შესაბამის Boolean-ს
const fruits2 = ["apple", "banana", "orange"];
console.log(fruits.includes("banana"));

const nums2 = [1, 2, 3, 4];
console.log(nums.includes(5));

const letters2 = ["a", "b", "c"];
console.log(letters.includes("c"));