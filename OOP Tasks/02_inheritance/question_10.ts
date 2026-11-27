// 10. Create a parent class Person with properties name and age. Create a child class Student that adds a property studentId.

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  studentId: number;

  constructor(name: string, age: number, studentId: number) {
    super(name, age);
    this.studentId = studentId;
  }
}

const student = new Student("John Doe", 23, 240123);
console.log(student);

export {};
