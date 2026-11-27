// 24. Create a parent class Instrument with a method play(). 
// Create child classes Guitar, Piano, and Drum that override the method.

class Instrument {
  play() {
    console.log("The instrument is playing.");
  }
}

class Guitar extends Instrument {
  override play() {
    console.log("Guitar is strumming chords.");
  }
}

class Piano extends Instrument {
  override play() {
    console.log("Piano is playing keys.");
  }
}

class Drum extends Instrument {
  override play() {
    console.log("Drum is beating rhythms.");
  }
}

const guitar = new Guitar();
guitar.play();

const piano = new Piano();
piano.play();

const drum = new Drum();
drum.play();
