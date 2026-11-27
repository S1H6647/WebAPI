class Animal {
  constructor(public name: string) {}

  eat(): void {
    console.log(`${this.name} is eating`);
  }

  makesound(): void {
    console.log(`${this.name} is marks sound`);
  }
}

class Dog extends Animal {
  override makesound(): void {
    console.log(`${this.name} barks`);
  }
}

const dog = new Dog("Buddy");
dog.makesound();
dog.eat();
