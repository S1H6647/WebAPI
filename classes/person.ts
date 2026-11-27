class Person {
  name: string;
  #age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.#age = age;
  }

  get age(): number {
    return this.#age;
  }

  set age(value: number) {
    if (value < 0) {
      throw new Error("Age cannot be negative");
    }
    this.#age = value;
  }
}

const person = new Person("John", 22);
// person.#age = 20;
console.log(person.age);
