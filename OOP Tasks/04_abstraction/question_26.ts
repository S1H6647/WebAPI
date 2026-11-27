// 26. Create an abstract class Animal with an abstract method makeSound(). Create child classes Dog and Cat with their own implementations.

abstract class Animal {
  abstract makeSound(): void;
}

class Dog extends Animal {
  override makeSound(): void {
    console.log("Woof!");
  }
}

class Cat extends Animal {
  override makeSound(): void {
    console.log("Meow!");
  }
}

const dog = new Dog();
dog.makeSound();

const cat = new Cat();
cat.makeSound();
