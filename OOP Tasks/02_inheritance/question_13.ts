// 13. Create a parent class Shape with a method display(). Create child classes Circle and Square that inherit from Shape.

class Shape {
  display(): void {}
}

class Circle extends Shape {
  display(): void {
    console.log("Circle");
  }
}

class Square extends Shape {
  display(): void {
    console.log("Square");
  }
}

const circle = new Circle();
const square = new Square();

circle.display();
square.display();

export {};
