// 36. Create an interface Shape with a method calculateArea(). Create a class Rectangle that implements the interface.

interface Shape {
  calculateArea(): number;
}
class Rectangle implements Shape {
  constructor(
    private width: number,
    private height: number,
  ) {}
  calculateArea(): number {
    return this.width * this.height;
  }
}

const rect = new Rectangle(5, 10);
console.log(rect.calculateArea());
