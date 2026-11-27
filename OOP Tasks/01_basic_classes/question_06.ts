// 6. Create a class PasswordManager with a private property password.
// Add a method checkPassword(input) that checks whether the entered password matches the stored password.

class PasswordManager {
  #password: string;

  constructor(password: string) {
    this.#password = password;
  }

  checkPassword(input: string): boolean {
    return this.#password === input;
  }
}

const passwordManager = new PasswordManager("myPassword");
console.log(passwordManager.checkPassword("mypassword"));
console.log(passwordManager.checkPassword("myPassword"));
