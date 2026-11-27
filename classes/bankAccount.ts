class BankAccount {
  constructor(
    public readonly accountNumber: string,
    private balance: number,
  ) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    console.log(
      `Account opened successfully for Account number: ${this.accountNumber}, your new balance is ${this.balance}`,
    );
  }

  depost(amount: number): void {
    if (amount < 0) {
      throw new Error("Amount must be positive");
    }
    this.balance += amount;
    console.log(`Amount ${amount} successfully deposited!`);
  }

  withdraw(amount: number): void {
    if (amount > 0 && amount > this.balance) {
      throw new Error("Insufficient balance");
    } else if (amount < 0) {
      throw new Error("Amount must be positive");
    }
    this.balance -= amount;
    console.log(`Amount ${amount} successfully withdrawn!`);
  }

  checkBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount("98764321789", 1000);

console.log(account.checkBalance());

account.depost(1000);

console.log(account.checkBalance());

// account.withdraw(3000)
