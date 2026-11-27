// 9. Create a parent class Animal with a property name and a method eat().
// Create a child class Dog that inherits from Animal and has an additional method bark().

class Animal {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  eat(): void {
    console.log(`${this.name} is eating.`);
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name);
  }

  bark(): void {
    console.log(`${this.name} is barking.`);
  }
}

const dog = new Dog("Buddy");
dog.eat();
dog.bark();

export {};
