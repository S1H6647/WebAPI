// 3. Create a class Employee with private properties name and salary. Create public methods to set and get the employee's salary.

class Employee {
  #name: string;
  #salary: number;

  constructor(name: string, salary: number) {
    this.#name = name;
    this.#salary = salary;
  }

  get salary(): number {
    return this.#salary;
  }

  set salary(value: number) {
    this.#salary = value;
  }
}

const employee = new Employee("John Doe", 0);
employee.salary = 60000;
console.log(employee.salary);

export {};
