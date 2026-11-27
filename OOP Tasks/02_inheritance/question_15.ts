// 15. Create a parent class Account with a property accountHolder.
// Create child classes SavingsAccount and CurrentAccount, each with their own additional property.

class Account {
  accountHolder: string;

  constructor(accountHolder: string) {
    this.accountHolder = accountHolder;
  }
}

class SavingsAccount extends Account {
  interestRate: number;

  constructor(accountHolder: string, interestRate: number) {
    super(accountHolder);
    this.interestRate = interestRate;
  }

  get showInterestRate() {
    return this.interestRate;
  }
}

class CurrentAccount extends Account {
  overdraftLimit: number;

  constructor(accountHolder: string, overdraftLimit: number) {
    super(accountHolder);
    this.overdraftLimit = overdraftLimit;
  }

  get showOverdraftLimit() {
    return this.overdraftLimit;
  }
}

const savingsAccount = new SavingsAccount("John Doe", 0.05);
const currentAccount = new CurrentAccount("Jane Doe", 1000);

console.log(savingsAccount.showInterestRate);
console.log(currentAccount.showOverdraftLimit);

export {};
