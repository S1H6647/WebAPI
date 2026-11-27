class Calculate {
  constructor(
    public length: number,
    public width: number,
    public checkNumber?: number,
    public fahrenheit?: number,
  ) {
    this.length = length;
    this.width = width;
    this.checkNumber = checkNumber;
    this.fahrenheit = fahrenheit;
  }

  getArea(): number {
    return this.length * this.width;
  }

  toCelsius(): number {
    if (this.fahrenheit === undefined) {
      throw new Error("fahrenheit is undefined");
    }
    return ((this.fahrenheit - 32) * 5) / 9;
  }

  isEven(): boolean {
    if (this.checkNumber === undefined) {
      throw new Error("checkNumber is undefined");
    } else if (this.checkNumber % 2 == 0) {
      return true;
    } else return false;
  }
}

const calc = new Calculate(10, 5, 4, 77);
const area = calc.getArea();
const celsius = calc.toCelsius();
const even = calc.isEven();

console.log(area);
console.log(celsius);
console.log(even);
