class StudentStatus {
  private pin: number;
  public name: string;

  constructor(pin: number, name: string) {
    this.pin = pin;
    this.name = name;
  }

  checkPin(pin: number): boolean {
    return this.pin === pin;
  }
}
const student: StudentStatus = new StudentStatus(1234, "John Doe");

// console.log(student.pin); // private field can't be changed
// console.log(student.name);

if (student.checkPin(101)) {
  console.log(`${student.name} entered the correct pin!`);
} else {
  console.log(`${student.name} entered the wrong pin!`);
}

