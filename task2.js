function createPlayer(brand, track, volume) {
    return {
        brand: brand,
        track: track,
        volume: volume,
        isPlaying: false,
        play: function () {
            this.isPlaying = true;
            console.log(this.brand + ": грає " + this.track);
        },
        pause: function () {
            this.isPlaying = false;
            console.log(this.brand + ": пауза");
        },
        volumeUp: function () {
            if (this.volume < 100) {
                this.volume += 10;
            }
            console.log(this.brand + ": гучність " + this.volume);
        }
    };
}

var player1 = createPlayer("Sony", "Song 1", 50);
var player2 = createPlayer("Apple", "Song 2", 30);
var player3 = createPlayer("Samsung", "Song 3", 70);

player1.play();
player1.volumeUp();
player2.play();
player2.pause();
player3.volumeUp();
