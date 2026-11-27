// 14. Create a parent class Device with a method turnOn(). Create child classes Laptop and Mobile that inherit from Device.

class Device {
  turnOn(): void {}
}

class Laptop extends Device {
  turnOn(): void {
    console.log("Laptop turns on slower");
  }
}
class Mobile extends Device {
  turnOn(): void {
    console.log("Mobile turns on faster");
  }
}

const laptop = new Laptop();
const mobile = new Mobile();

laptop.turnOn();
mobile.turnOn();

export {};
