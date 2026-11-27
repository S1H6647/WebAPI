// 29. Create an abstract class Payment with an abstract method processPayment(amount). Create child classes CashPayment and CardPayment.

abstract class Payment {
  abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
  processPayment(amount: number): void {
    console.log(`Processing cash payment of $${amount}`);
  }
}
class CardPayment extends Payment {
  processPayment(amount: number): void {
    console.log(`Processing card payment of $${amount}`);
  }
}

const cashPayment = new CashPayment();
cashPayment.processPayment(100);

const cardPayment = new CardPayment();
cardPayment.processPayment(200);
