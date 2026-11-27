// 32. Create an abstract class Game with an abstract method start(). Create child classes FootballGame and CricketGame that implement the method.

abstract class Game {
  constructor(protected readonly name: string) {}

  abstract start(): void;
}

class FootballGame extends Game {
  constructor() {
    super("Football");
  }

  override start(): void {
    console.log(`${this.name} game started. Kick off!`);
  }
}

class CricketGame extends Game {
  constructor() {
    super("Cricket");
  }

  override start(): void {
    console.log(`${this.name} game started. Play ball!`);
  }
}

const games: Game[] = [new FootballGame(), new CricketGame()];

games.forEach((game) => {
  game.start();
});
