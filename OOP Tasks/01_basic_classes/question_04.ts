// 4. Create a class Mobile with a private property price. Create a method setPrice() to update the price and getPrice() to return the price.

class Mobile {
  #price: number;

  constructor(price: number) {
    this.#price = price;
  }

  getPrice(): number {
    return this.#price;
  }

  setPrice(price: number): void {
    this.#price = price;
  }
}

const mobile = new Mobile(1000);
console.log(mobile.getPrice());
mobile.setPrice(2000);
console.log(mobile.getPrice());
