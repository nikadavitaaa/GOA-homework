class User {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}

export default User;

export function getUserName(user) {
    console.log(user.name);
}

export function getUserAge(user) {
    console.log(user.age);
}
