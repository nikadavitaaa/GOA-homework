const arr = [
    { id: 123, name: "Nika" },
    { id: 456, name: "Ana" }
];

const namesWithMap = arr.map(obj => obj.name);
console.log(namesWithMap);

function manualMap(array, callback) {
    const result = [];
    for (let num = 0; num < array.length; num++) {
        result.push(callback(array[num], num, array));
    }
    return result;
}

const namesWithManualMap = manualMap(arr, obj => obj.name);
console.log(namesWithManualMap);

// map მეთოდი ძალიან მოსახერხებელია როცა გვინდა რთული სტრუქტურიდან, მაგალითად ობიექტების მასივიდან, ავიღოთ მხოლოდ ერთი კონკრეტული ველი და შევქმნათ ახალი მარტივი მასივი ამ მნიშვნელობებით, ამისთვის არ გვჭირდება if-ების ხელით წერა, map ავტომატურად ქმნის ახალ მასივსდა თითო ელემენტზე გვაძლევს წვდომას, რომ რაც გვინდა ის დავაბრუნოთ.
