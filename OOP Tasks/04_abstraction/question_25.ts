// 25. Create an abstract class Shape with an abstract method calculateArea(). Create a child class Circle that implements the method.

abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  override calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

const circle = new Circle(52);
console.log(circle.calculateArea());
