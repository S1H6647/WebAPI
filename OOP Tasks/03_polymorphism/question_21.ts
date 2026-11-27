// 21. Create a parent class Payment with a method pay(). 
// Create child classes CashPayment, CardPayment, and OnlinePayment that override the method.

class Payment {
  amount: number;

  constructor(amount: number) {
    this.amount = amount;
  }

  pay() {
    console.log(`Paying ${this.amount}.`);
  }
}

class CashPayment extends Payment {
  override pay() {
    console.log(`Paying ${this.amount} in cash.`);
  }
}

class CardPayment extends Payment {
  override pay() {
    console.log(`Paying ${this.amount} with a card.`);
  }
}

class OnlinePayment extends Payment {
  override pay() {
    console.log(`Paying ${this.amount} online.`);
  }
}

const cash = new CashPayment(50);
cash.pay();

const card = new CardPayment(100);
card.pay();

const online = new OnlinePayment(25);
online.pay();
