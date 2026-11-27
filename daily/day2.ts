const studentId: number = 2001;

let studentName: string = "Ram";

const isPresent: boolean = true;

let data: any = "Ram";

// console.log(
//   `Student Id: ${studentId} | Student Name: ${studentName.toLocaleUpperCase()} | Is Present: ${isPresent}`,
// );

// console.log(typeof data);
// data = true
// console.log(typeof data);

// void: prints, returns nothing
function sayWelcome(name: string): void {
  console.log(`Welcome, ${name}`);
}
// sayWelcome("John");

// never: always throws an error
function stopWithError(message: string): never {
  throw new Error(`STOP ${message}`);
}
stopWithError("Jane");

