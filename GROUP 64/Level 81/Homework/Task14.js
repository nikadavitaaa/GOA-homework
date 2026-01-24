class Player {
    constructor(name) {
        this.name = name;
    }
}

class GamePlayer extends Player {
    static playersCount = 0;

    constructor(name, level) {
        super(name);
        this.level = level;
        GamePlayer.playersCount++;
    }

    static resetPlayers() {
        GamePlayer.playersCount = 0;
    }
}

const player1 = new GamePlayer("Luka", 5);
const player2 = new GamePlayer("Nika", 3);

console.log(GamePlayer.playersCount);
GamePlayer.resetPlayers();
console.log(GamePlayer.playersCount);
