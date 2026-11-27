// 34. Create an interface EmployeeDetails with properties id, name, and salary. Create a class Employee that implements the interface.

interface EmployeeDetails {
  id: number;
  name: string;
  salary: number;
}

class Employee implements EmployeeDetails {
  constructor(
    public id: number,
    public name: string,
    public salary: number,
  ) {}

  displayDetails(): void {
    console.log(`ID: ${this.id}, Name: ${this.name}, Salary: ${this.salary}`);
  }
}
const employee = new Employee(1, "John Doe", 50000);
employee.displayDetails();
