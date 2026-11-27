let student: string[] = ["ABC", "EFG", "LMN"];

let rank: number[] = [20, 30, 40, 50, 60, 70, 80, 90];
// console.log(rank.filter((n: number) => n > 60));

let studentDetial: [
  name: string,
  address: string,
  contactNumber: number,
  isPresent: boolean,
] = ["John Doe", "Kathmandu", 9856321475, true];

// studentDetial.map((student) => console.log(student));

// console.log(student.indexOf("ABC"));
// console.log(student.includes("ABC"));

type Status = "Pending" | "Success" | "Error";

let Status: Status = "Success";

enum StatusCode {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  INTERNAL_SERVER_ERROR = 500,
}

let currentStatusCode: StatusCode = StatusCode.OK;
// console.log(currentStatusCode);

let customerDetails: {
  readonly id: number;
  name: string;
  address?: string;
  contactNumber: number;
} = {
  id: 101,
  name: "John Doe",
  address: "Kathmandu",
  contactNumber: 9856743587,
};
// console.log(customerDetails);

const getArea = (width: number, height: number): number => width * height;

const toCelsius = (f: number) => ((f - 32) * 5) / 9;

const isEven = (n: number): boolean => {
  if (n % 2 == 0) return true;
  return false;
};

// console.log(getArea(6, 7));
// console.log(toCelsius(100));
// console.log(isEven(6));

// ! Error

const format = (val: string | number): string => {
  if (typeof val === "string") {
    return val.toUpperCase();
  }
  return val.toFixed(2);
};

// console.log(format("five"));
// console.log(format(5.109283921));

// ! Try/Catch

try {
  let age: number = -1;
  if (age < 0) {
    throw new Error("Age cannot be negative");
  }
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log(error.message);
  }
}
