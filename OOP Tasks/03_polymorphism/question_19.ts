// 19. Create a parent class Vehicle with a method move(). 
// Create child classes Car, Bike, and Airplane that override the method.

class Vehicle {
  move() {
    console.log("The vehicle is moving.");
  }
}

class Car extends Vehicle {
  override move() {
    console.log("Car is driving on the road.");
  }
}

class Bike extends Vehicle {
  override move() {
    console.log("Bike is pedaling along the path.");
  }
}

class Airplane extends Vehicle {
  override move() {
    console.log("Airplane is flying through the sky.");
  }
}

const car = new Car();
car.move();

const bike = new Bike();
bike.move();

const airplane = new Airplane();
airplane.move();
