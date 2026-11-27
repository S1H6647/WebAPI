// 11. Create a parent class Vehicle with properties brand and speed. Create a child class Car with an additional property numberOfDoors.

class Vehicle {
  brand: string;
  speed: number;

  constructor(brand: string, speed: number) {
    this.brand = brand;
    this.speed = speed;
  }
}

class BYD extends Vehicle {
  numberOfDoors: number;

  constructor(brand: string, speed: number, numberOfDoors: number) {
    super(brand, speed);
    this.numberOfDoors = numberOfDoors;
  }
}

const byd = new BYD("BYD", 100, 4);
console.log(byd);
