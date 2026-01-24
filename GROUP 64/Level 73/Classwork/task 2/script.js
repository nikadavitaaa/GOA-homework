let jobDate = new Date("2023-09-05");


console.log("Year:", jobDate.getFullYear()); // წელი
console.log("Month:", jobDate.getMonth() - 1); // თვე (იწყება 0-იდან)
console.log("Date:", jobDate.getDate()); // რიცხვი
console.log("Day:", jobDate.getDay()); // კვირის დღე (0 = კვირა ...)
console.log("Hours:", jobDate.getHours()); // საათები
console.log("Minutes:", jobDate.getMinutes()); // წუთები
console.log("Seconds:", jobDate.getSeconds()); // წამები

// Date - ს არგუმენტი თუ არ გადაეცა მოგვცემს ახლანდელ დროს
