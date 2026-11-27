interface Student {
  name: string;
  age: number;
  course?: string;

  display(): void;
}

const student: Student = {
  name: "John",
  age: 20,

  display() {
    console.log(`Name: ${this.name}, Age: ${this.age}`);
  },
};

student.display();
