class Animal {
    sound() {
        console.log("Unknown sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Bark!");
    }
}

const genericAnimal = new Animal();
genericAnimal.sound();

const dog = new Dog();
dog.sound();
