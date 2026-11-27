class Area {
  calculate(): number {
    return 0;
  }
}

class Circle extends Area {
  constructor(public radius: number) {
    super();
    this.radius = radius;
  }

  override calculate(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Triangle extends Area {
  constructor(
    public base: number,
    public height: number,
  ) {
    super();
    this.base = base;
    this.height = height;
  }

  override calculate(): number {
    return (1 / 2) * this.base * this.height;
  }
}

class Square extends Area {
  constructor(public length: number) {
    super();
    this.length = length;
  }

  override calculate(): number {
    return this.length ** 2;
  }
}

function calculateArea(areas: Area[]): number[] {
  const result: number[] = [];
  areas.forEach((area) => {
    result.push(area.calculate());
  });
  return result;
}

const circle = new Circle(5);
const triangle = new Triangle(10, 10);
const square = new Square(10);

console.log(calculateArea([circle, triangle, square]));
