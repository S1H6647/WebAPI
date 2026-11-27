// 33. Create an interface StudentDetails with properties name, age, and address. Create an object that follows the interface.

interface StudentDetails {
  name: string;
  age: number;
  address: string;
}

const student: StudentDetails = {
  name: "John Doe",
  age: 20,
  address: "Dillibazar",
};

console.log(student);
