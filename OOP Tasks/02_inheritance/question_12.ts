// 12. Create a parent class Employee with properties name and salary. Create a child class Manager with an additional property department.

class Employee {
  name: string;
  salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }
}

class Manager extends Employee {
  department: string;

  constructor(name: string, salary: number, department: string) {
    super(name, salary);
    this.department = department;
  }
}

const employee = new Employee("John Doe", 60000);
const manager = new Manager("Jane Doe", 80000, "IT");

console.log(employee);
console.log(manager);

export {};
