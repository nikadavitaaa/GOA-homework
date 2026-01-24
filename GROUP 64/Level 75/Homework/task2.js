// გლობალური არეალი
var globalVar = "I am a var (global)";
let globalLet = "I am a let (global)";
const globalConst = "I am a const (global)";

console.log(globalVar);
console.log(globalLet);
console.log(globalConst);

// ბლოკის არეალი
{
    var blockVar = "I am a var (block)";
    let blockLet = "I am a let (block)";
    const blockConst = "I am a const (block)";

    console.log(blockVar);
    console.log(blockLet);
    console.log(blockConst);
}

console.log(blockVar);

// ფუნქციის არეალი
function testFunction() {
    var funcVar = "I am a var (function)";
    let funcLet = "I am a let (function)";
    const funcConst = "I am a const (function)";
    console.log(funcVar);
    console.log(funcLet);
    console.log(funcConst);
}

testFunction();

// ლექსიკური არეალის მაგალითი
function outerFunction() {
    let outerVar = "I am outer";

    function innerFunction() {
        console.log(outerVar);
        let innerVar = "I am inner";
        console.log(innerVar);
    }

    innerFunction();
}

outerFunction();