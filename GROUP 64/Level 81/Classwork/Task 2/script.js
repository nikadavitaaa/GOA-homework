function myFunc(firstArg, ...otherArgs) {
    console.log("ager pirveli:", firstArg);
    console.log("aha eseni arminda:", otherArgs);
}
myFunc(5, 6, 7, 8);


let startList = [1, 2];
let endList = [3, 4];
let combined = [...startList, ...endList];

console.log("Combined list:", combined);
