// 28. Create an abstract class Employee with an abstract method calculateSalary(). Create child classes FullTimeEmployee and PartTimeEmployee.

abstract class Employee {
  abstract calcualteSalary(): number;
}

class FullTimeEmployee extends Employee {
  monthlySalary: number;

  constructor(monthlySalary: number) {
    super();
    this.monthlySalary = monthlySalary;
  }

  calcualteSalary(): number {
    return this.monthlySalary;
  }
}

class PartTimeEmployee extends Employee {
  hourlyRate: number;
  hoursWorked: number;

  constructor(hourlyRate: number, hoursWorked: number) {
    super();
    this.hourlyRate = hourlyRate;
    this.hoursWorked = hoursWorked;
  }

  calcualteSalary(): number {
    return this.hourlyRate * this.hoursWorked;
  }
}

const fullTimeEmployee = new FullTimeEmployee(5000);
console.log(fullTimeEmployee.calcualteSalary());

const partTimeEmployee = new PartTimeEmployee(20, 80);
console.log(partTimeEmployee.calcualteSalary());
