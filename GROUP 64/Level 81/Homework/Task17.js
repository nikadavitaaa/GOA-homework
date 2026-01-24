const school = {
    name: "Greenwood High",
    director: {
        firstName: "Nika",
        lastName: "Davitashvili"
    }
};

const { director: { firstName, lastName } } = school;

console.log(`${firstName} ${lastName}`);
