const apple = document.getElementById("item1");
console.log("getElementById:", apple.textContent);

const liElements = document.getElementsByTagName("li");
console.log("getElementsByTagName:", liElements);

const classItems = document.getElementsByClassName("list-item");
console.log("getElementsByClassName:", classItems);

const banana = document.getElementById("item2");
console.log("previousElementSibling of Banana:", banana.previousElementSibling.textContent);

console.log("nextElementSibling of Banana:", banana.nextElementSibling.textContent);

const myList = document.getElementById("myList");
console.log("firstChild:", myList.firstChild);

console.log("firstElementChild:", myList.firstElementChild.textContent);

console.log("lastChild:", myList.lastChild);
console.log("lastElementChild:", myList.lastElementChild.textContent);


console.log("childNodes of ul:", myList.childNodes);