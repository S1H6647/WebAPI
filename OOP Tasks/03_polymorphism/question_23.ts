// 23. Create a class Printer with a method print(). Create child classes ColorPrinter and BlackAndWhitePrinter that override the method.

class Printer {
  document: string;

  constructor(document: string) {
    this.document = document;
  }

  print() {
    console.log(`Printing ${this.document}.`);
  }
}

class ColorPrinter extends Printer {
  override print() {
    console.log(`Printing ${this.document} in color.`);
  }
}

class BlackAndWhitePrinter extends Printer {
  override print() {
    console.log(`Printing ${this.document} in black and white.`);
  }
}

const colorPrinter = new ColorPrinter("photo");
colorPrinter.print();

const blackAndWhitePrinter = new BlackAndWhitePrinter("report");
blackAndWhitePrinter.print();
