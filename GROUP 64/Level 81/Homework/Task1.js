const usernameKey = "username";
const emailKey = "email";
const scoreKey = "score";

const user = {
    [usernameKey]: "Luka",
    [emailKey]: "luka@gmail.com",
    [scoreKey]: 100
};

function increaseScore(amount) {
    user[scoreKey] += amount;
}

increaseScore(50);
console.log(user);
