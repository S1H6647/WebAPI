// 22. Create a parent class Notification with a method send().
// Create child classes EmailNotification and SMSNotification that implement different sending messages.

class Notification {
  message: string;

  constructor(message: string) {
    this.message = message;
  }

  send() {
    console.log(`Sending notification: ${this.message}`);
  }
}

class EmailNotification extends Notification {
  override send() {
    console.log(`Sending email: ${this.message}`);
  }
}

class SMSNotification extends Notification {
  override send() {
    console.log(`Sending SMS: ${this.message}`);
  }
}

const email = new EmailNotification("Your order has shipped.");
email.send();

const sms = new SMSNotification("Your code is 123456.");
sms.send();

export {};
