class Calculator {
  static PI: number = 3.14159;

  static areaOfCircle(r: number): number {
    return Calculator.PI * r * r;
  }
}

console.log(Calculator.areaOfCircle(14));
