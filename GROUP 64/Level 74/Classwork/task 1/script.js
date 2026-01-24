// 1. getElementsByTagName - აბრუნებს ყველა ელემენტს კონკრეტული tag-ის სახელით
let divs = document.getElementsByTagName('div');
console.log("ყველა div ელემენტი:", divs);

// 2. getElementsByClassName - აბრუნებს ყველა ელემენტს კონკრეტული class-ის სახელით
let products = document.getElementsByClassName('product');
console.log("ყველა product კლასის ელემენტი:", products);

// 3. previousElementSibling - იღებს წინა ელემენტს, რომელიც იგივე "შთამომავლობისაა"
let secondProduct = products[1];
console.log("h2 prev element:", secondProduct.previousElementSibling);

// 4. nextElementSibling - იღებს შემდეგ ელემენტს, რომელიც იგივე "შთამომავლობისაა"
let firstProduct = products[0];
console.log("h1 next element:", firstProduct.nextElementSibling);

// 5. firstChild - იღებს ელემენტის პირველ "შვილს"
console.log("h1 first child:", firstProduct.firstChild);

// 6. lastChild - იღებს ელემენტის ბოლო "შვილს"
console.log("h1 last child:", firstProduct.lastChild);