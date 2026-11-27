// 39. Create an interface User with properties username and email and a method displayDetails().
// Create a class Admin that implements the interface and adds an extra property role.

interface User {
  username: string;
  email: string;

  displayDetails(): void;
}

class Admin implements User {
  role: string;

  constructor(
    public username: string,
    public email: string,
    role: string,
  ) {
    this.role = role;
  }

  displayDetails(): void {
    console.log(
      `Username: ${this.username}, Email: ${this.email}, Role: ${this.role}`,
    );
  }
}

const admin = new Admin("s1h", "example@exam.com", "admin");
admin.displayDetails();
