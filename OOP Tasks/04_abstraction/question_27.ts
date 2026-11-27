// 27. Create an abstract class Vehicle with an abstract method start() and a normal method stop(). Create a child class Car.

abstract class Vehicle {
  abstract start(): void;
  stop(): void {
    console.log("Stopping...");
  }
}

class Car extends Vehicle {
  override start(): void {
    console.log("Starting...");
  }
}

const car = new Car();
car.start();
car.stop();
