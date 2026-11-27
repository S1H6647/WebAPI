// 18. Create a parent class Shape with a method calculateArea(). 
// Create child classes Circle and Rectangle that implement their own area calculation.

class Shape {
  calculateArea() {
    return 0;
  }
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  override calculateArea() {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }

  override calculateArea() {
    return this.width * this.height;
  }
}

const circle = new Circle(5);
console.log(`Circle area: ${circle.calculateArea()}`);

const rectangle = new Rectangle(4, 6);
console.log(`Rectangle area: ${rectangle.calculateArea()}`);
