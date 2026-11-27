// 37. Create an interface Payment with a method pay(amount: number). Create classes CashPayment and CardPayment that implement the interface.

interface Payment {
  pay(amount: number): void;
}
class CashPayment implements Payment {
  pay(amount: number): void {
    console.log(`Paying ${amount} via cash.`);
  }
}

class CardPayment implements Payment {
  pay(amount: number): void {
    console.log(`Paying ${amount} via card.`);
  }
}

const cashPayment = new CashPayment();
const cardPayment = new CardPayment();

cashPayment.pay(100);
cardPayment.pay(200);
