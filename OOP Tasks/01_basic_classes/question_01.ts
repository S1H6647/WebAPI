// 1. Create a class Student with private properties name and age.
// Use a constructor to initialize them and a public method displayDetails() to display the student information.

class Student {
  #name: string;
  #age: number;
  constructor(name: string, age: number) {
    this.#name = name;
    this.#age = age;
  }

  public displayDetails() {
    console.log(`Student Details:
      Name: ${this.#name},
      Age: ${this.#age}
    `);
  }
}

const student = new Student("John Doe", 20);
student.displayDetails();
