// Push - მასივის ბოლოს ამატებს ელემენტს
const nums = [1, 2, 3];
nums.push(4);
console.log(nums);

const fruits = ["apple", "banana"];
fruits.push("orange");
console.log(fruits);

// Pop - მასივის ბოლოდან შლის ელემენტს
const nums1 = [10, 20, 30];
nums1.pop();
console.log(nums1);

const cars = ["BMW", "Mercedes", "Audi"];
cars.pop();
console.log(cars);

// Unshift - მასივის დასაწყისში ამატებს ელემენტს
const nums2 = [2, 3, 4];
nums2.unshift(1);
console.log(nums2);

const names = ["Luka", "Ana"];
names.unshift("Nika");
console.log(names);

// Shift - მასივის დასაწყისიდან შლის ელემენტს
const nums3 = [5, 6, 7];
nums3.shift();
console.log(nums3);

const animals = ["dog", "cat", "bird"];
animals.shift();
console.log(animals);

// Slice - ქმნის ახალ მასივს მოცემული მასივის ნაწილისგან
const nums4 = [10, 20, 30, 40];
const part = nums4.slice(1, 3);
console.log(part);

const letters = ["a", "b", "c", "d", "e"];
const lastThree = letters.slice(2);
console.log(lastThree);

// Splice - მასივში ელემენტებს შლის, ამატებს ან ორივეს ერთად აკეთებს
const nums5 = [1, 2, 3, 4, 5];
nums5.splice(1, 2);
console.log(nums5);

const fruits1 = ["apple", "banana", "orange"];
fruits.splice(1, 1, "kiwi", "mango");
console.log(fruits);
