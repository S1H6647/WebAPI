abstract class Shape {
  abstract calcualteArea(): number;

  display(): void {
    console.log("Calculating area...");
  }
}

class Rectangle extends Shape {
  private length: number;
  private height: number;

  constructor(length: number, height: number) {
    super();
    this.length = length;
    this.height = height;
  }

  calcualteArea(): number {
    return this.length * this.height;
  }
}

const rec = new Rectangle(10, 6);
rec.display();
console.log(rec.calcualteArea());
