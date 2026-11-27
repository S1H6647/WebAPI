// 17. Create a parent class Animal with a method makeSound(). Create child classes Dog and Cat that override the method with different sounds.

class Animal {
  makeSound() {
    console.log("Animal makes sound!");
  }
}

class Dog extends Animal {
  override makeSound() {
    console.log("Dog barks!");
  }
}

class Cat extends Animal {
  override makeSound() {
    console.log("Cat barks!");
  }
}

const dog = new Dog();
dog.makeSound();

const cat = new Cat();
cat.makeSound();
