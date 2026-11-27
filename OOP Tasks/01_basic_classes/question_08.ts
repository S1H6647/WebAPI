// 8. Create a class Person with a private property age.
// Add a method setAge(age) that only accepts ages between 1 and 100 and a method getAge() to return the age.

class Person {
  #age: number;

  constructor(age: number) {
    this.#age = age;
  }

  setAge(age: number): void {
    if (age < 1 && age > 100) throw new Error("Age must be between 1 and 100");
    this.#age = age;
  }

  getAge(): number {
    return this.#age;
  }
}

const person = new Person(25);
person.setAge(30);
console.log(person.getAge());

export {};
