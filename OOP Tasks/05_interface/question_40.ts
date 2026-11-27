// 40. Create an interface Device with properties brand and model and a method turnOn(). Create classes Laptop and Mobile that implement the interface.

interface Device {
  brand: string;
  model: string;

  turnOn(): void;
}

class Laptop implements Device {
  constructor(
    public brand: string,
    public model: string,
  ) {}

  turnOn(): void {
    console.log(`Turning on ${this.brand} ${this.model}`);
  }
}

class Mobile implements Device {
  constructor(
    public brand: string,
    public model: string,
  ) {}

  turnOn(): void {
    console.log(`Turning on ${this.brand} ${this.model}`);
  }
}

const laptop = new Laptop("Asus", "tuf A15");
const mobile = new Mobile("iPhone", "11 Pro Max");
laptop.turnOn();
mobile.turnOn();
