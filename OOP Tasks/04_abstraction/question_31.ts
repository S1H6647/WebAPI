// 31. Create an abstract class Account with an abstract method calculateInterest(). Create child classes SavingsAccount and FixedDepositAccount with different interest calculations.

abstract class Account {
  protected balance: number;

  constructor(balance: number) {
    this.balance = balance;
  }

  abstract calculateInterest(): number;
}

class SavingsAccount extends Account {
  constructor(
    balance: number,
    private readonly rate = 0.03,
  ) {
    super(balance);
  }

  override calculateInterest(): number {
    return this.balance * this.rate;
  }
}

class FixedDepositAccount extends Account {
  constructor(
    balance: number,
    private readonly rate = 0.07,
    private readonly years = 1,
  ) {
    super(balance);
  }

  override calculateInterest(): number {
    return this.balance * Math.pow(1 + this.rate, this.years) - this.balance;
  }
}

const accounts: Account[] = [new SavingsAccount(1000), new FixedDepositAccount(1000)];

accounts.forEach((account) => {
  console.log(`Interest: ${account.calculateInterest().toFixed(2)}`);
});
