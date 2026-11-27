// 20. Create a parent class Employee with a method calculateSalary(). 
// Create child classes FullTimeEmployee and PartTimeEmployee that calculate salaries differently.

class Employee {
  name: string;

  constructor(name: string) {
    this.name = name;
  }

  calculateSalary() {
    return 0;
  }
}

class FullTimeEmployee extends Employee {
  monthlySalary: number;

  constructor(name: string, monthlySalary: number) {
    super(name);
    this.monthlySalary = monthlySalary;
  }

  override calculateSalary() {
    return this.monthlySalary;
  }
}

class PartTimeEmployee extends Employee {
  hourlyRate: number;
  hoursWorked: number;

  constructor(name: string, hourlyRate: number, hoursWorked: number) {
    super(name);
    this.hourlyRate = hourlyRate;
    this.hoursWorked = hoursWorked;
  }

  override calculateSalary() {
    return this.hourlyRate * this.hoursWorked;
  }
}

const fullTime = new FullTimeEmployee("Alice", 5000);
console.log(`${fullTime.name}'s salary: ${fullTime.calculateSalary()}`);

const partTime = new PartTimeEmployee("Bob", 20, 80);
console.log(`${partTime.name}'s salary: ${partTime.calculateSalary()}`);
