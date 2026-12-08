// Cтворіть тип об'єктів (функцію-конструктор) MP3-плеєрів (об'єкт має мати мінімум 3 властивості і 2 методи). Створіть деікілька екземплярів MP3-плеєрів.
function Mp3Player(brand, track, volume) {
    this.brand = brand;
    this.track = track;
    this.volume = volume;
    this.isPlaying = false;

    this.play = function () {
        this.isPlaying = true;
        console.log(this.brand + ": грає " + this.track);
    };

    this.pause = function () {
        this.isPlaying = false;
        console.log(this.brand + ": пауза");
    };

    this.volumeUp = function () {
        if (this.volume < 100) {
            this.volume += 10;
        }
        console.log(this.brand + ": гучність " + this.volume);
    };
}

var player1 = new Mp3Player("Sony", "Song 1", 50);
var player2 = new Mp3Player("Apple", "Song 2", 30);
var player3 = new Mp3Player("Samsung", "Song 3", 70);

player1.play();
player1.volumeUp();
player2.play();
player2.pause();
player3.volumeUp();
