// 7. Create a class Product with a private property stock.
// Add methods addStock(quantity) and sellProduct(quantity). Do not allow the stock to become negative.

class Product {
  #stock: number;

  constructor(stock: number) {
    this.#stock = stock;
    console.log(`Product created with stock: ${this.#stock}`);
  }

  addStock(quantity: number): void {
    if (quantity < 0) throw new Error("Quantity must be positive");
    this.#stock += quantity;
    console.log(`Stock successfully added! Your stock is now: ${this.#stock}`);
  }

  sellProduct(quantity: number): void {
    if (quantity < 0) throw new Error("Quantity must be positive");
    this.#stock -= quantity;
    console.log(`Stock successfully sold! Your stock is now: ${this.#stock}`);
  }
}

const product = new Product(100);
product.addStock(50);
product.sellProduct(20);
