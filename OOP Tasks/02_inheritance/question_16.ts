// 16. Create a parent class Food with properties name and price.
// Create a child class Pizza with an additional property size. Use super() to initialize the parent properties.

class Food {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

class Pizza extends Food {
  size: number;

  constructor(name: string, price: number, size: number) {
    super(name, price);
    this.size = size;
  }
}

const myPizza = new Pizza("Pepperoni", 10, 12);
console.log(myPizza);
