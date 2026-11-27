class Student {
  constructor(
    public name: string,
    public age: number,
  ) {}

  introduce(): void {
    console.log(`Hi, I'm ${this.name}, and I'm ${this.age}`);
  }
}

const student1 = new Student("Sanjit", 20);
student1.introduce();
