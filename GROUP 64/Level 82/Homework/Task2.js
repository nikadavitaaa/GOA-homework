const user = { name: "Nika", age: 25 };
const details = { city: "Tbilisi", country: "Georgia" };

// spread ოპერატორის გამოყენებით ობიექტები გაერთიანება
// ... ოპერატორი "დაშლის" ობიექტის key-value წყვილებს
const fullUser = { ...user, ...details };

console.log(fullUser); 
