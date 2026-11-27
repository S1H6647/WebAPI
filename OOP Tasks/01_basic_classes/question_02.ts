// 2. Create a class BankAccount with a private property balance.
// Add methods deposit(amount) and withdraw(amount) to update the balance. Display the final balance.

class BankAccount {
  #balance: number;

  constructor(balance: number) {
    this.#balance = balance;
    console.log(`Bank account created with balance: ${this.#balance}`);
  }

  public deposit(amount: number) {
    if (amount < 0) throw new Error("Amount must be positive");
    this.#balance += amount;
    console.log(
      `Amount successfully deposited! Your balance is now: ${this.#balance}`,
    );
  }

  public withdraw(amount: number) {
    if (amount < 0) {
      throw new Error("Amount must be positive");
    } else if (amount > this.#balance) {
      throw new Error("Insufficient balance");
    }
    this.#balance -= amount;
    console.log(
      `Amount successfully withdrawn! Your balance is now: ${this.#balance}`,
    );
  }

  public displayBalance() {
    console.log(`Balance: ${this.#balance}`);
  }
}

const account = new BankAccount(1000);
account.deposit(500);
account.withdraw(200);
account.displayBalance();
