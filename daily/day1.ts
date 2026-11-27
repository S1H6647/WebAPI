let username: string = "John";
let points: number = 32;
let active: boolean = true;

// console.log(username, points, active);

const printer = (range: number) => {
  console.log(`Printing 'Hello' for ${range} times!`);
  while (range > 0) {
    console.log("Hello");
    range--;
  }
};

printer(10);
