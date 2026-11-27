// 5. Create a class Rectangle with private properties length and width. Add methods to set the dimensions and calculate the area.

class Rectangle {
  #length: number;
  #width: number;

  constructor(length: number, width: number) {
    this.#length = length;
    this.#width = width;
  }

  dimensions(length: number, width: number): void {
    this.#length = length;
    this.#width = width;
  }

  calculateArea() {
    return this.#length * this.#width;
  }
}

const rectangle = new Rectangle(5, 10);
console.log(rectangle.calculateArea());
