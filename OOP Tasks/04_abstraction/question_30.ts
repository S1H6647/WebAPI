// 30. Create an abstract class Appliance with an abstract method operate() and a normal method turnOff().
// Create child classes Fan and WashingMachine.

abstract class Appliance {
  protected isOn = false;

  abstract operate(): void;

  turnOn(): void {
    this.isOn = true;
  }

  turnOff(): void {
    this.isOn = false;
  }
}

class Fan extends Appliance {
  constructor(private speed: 1 | 2 | 3 = 1) {
    super();
  }

  override operate(): void {
    if (!this.isOn) {
      console.log(`Fan is off. Turn it on first to operate!`);
      return;
    }

    console.log(`Fan blade is rotating at the speed of ${this.speed}`);
  }
}

class WashingMachine extends Appliance {
  constructor(
    private load: number,
    private readonly maxLoad = 7,
  ) {
    super();
  }

  override operate(): void {
    if (!this.isOn) {
      console.log(`Washing Machine is off. Turn it on first to operate!`);
      return;
    }
    if (this.load > this.maxLoad) {
      console.log(`Overload! Max is ${this.maxLoad}!`);
    }

    console.log("Filling drum with water...");
    console.log("Washing...");
    console.log("Rinsing...");
    console.log("Spinning...");
    console.log("Cycle complete.");
  }
}

const appliances: Appliance[] = [new Fan(2), new WashingMachine(5)];

appliances.forEach((a) => {
  a.turnOn();
  a.operate();
});
