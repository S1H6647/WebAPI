// 38. Create an interface Animal with a method makeSound(). Create classes Dog and Cat that implement the interface.

interface Animal {
  makeSound(): void;
}
class Dog implements Animal {
  makeSound(): void {
    console.log("Woof!");
  }
}

class Cat implements Animal {
  makeSound(): void {
    console.log("Meow!");
  }
}

const dog = new Dog();
const cat = new Cat();

dog.makeSound();
cat.makeSound();
