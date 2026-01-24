const myMap = new Map(
    [
        [
            ["Name", "nika"],
            ["Age", 15,],
            ["SkinColor", "white"],
            ["Heigh", 280]
        ]
    ]
)
// get – მნიშვნელობის წამოღება
console.log("Name =", myMap.get("Name"));

// has – არსებობს თუარა გასაღები map-ში
console.log(myMap.has("Age"));

// set – ახალი წყვილის დამატება
myMap.set("Sport", "Bjj");
console.log(myMap);

// delete – წყვილის წაშლა
myMap.delete("SkinColor");

// keys – ყველა გასაღები
console.log([myMap.keys()]);

// values – ყველა მნიშვნელობა
console.log([myMap.values()]);

// entries – წყვილები
console.log([myMap.entries()]);

// myMap.clear(); – ყველაფრის წაშლა

// ------------------------------------

const mySet = new Set([1, 2, 3, 4, 5]);

console.log("დაწყებითი Set:", mySet);

// add – ახალი ელემენტის ჩაატება
mySet.add(10);

// delete – ელემენტის წაშლა
mySet.delete(3);

// has – შეიცავს თუ არა ელემენტს
console.log(mySet.has(4));

// size – სეტის ზომა
console.log(mySet.size);

// values – მნიშვნელობების გამოტანა
console.log([mySet.values()]);

// mySet.clear(); – გაწმენდა
