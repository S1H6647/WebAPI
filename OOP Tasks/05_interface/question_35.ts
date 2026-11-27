// 35. Create an interface Vehicle with properties brand and speed and a method start(). Create a class Car that implements the interface.

interface Vechile {
  brand: string;
  speed: number;

  start(): void;
}

class Car implements Vechile {
  constructor(
    public brand: string,
    public speed: number,
  ) {}

  start(): void {
    console.log(`Starting the car: ${this.brand} at ${this.speed} km/h`);
  }
}

const car = new Car("Toyota", 120);
car.start();
