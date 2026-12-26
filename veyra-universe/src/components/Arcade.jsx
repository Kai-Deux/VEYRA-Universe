import { useState } from "react";
import MemoryHeading from "./MemoryHeading";
import games from "../data/games";
import ElderRealm from "./games/ElderRealm";
import ShadowOrder from "./games/ShadowOrder";

function Arcade({ onGameChange }) {
  const [selectedGame, setSelectedGame] = useState(null);
  const activeGame = games.find((game) => game.id === selectedGame);

  function enterGame(gameId) {
    setSelectedGame(gameId);
    onGameChange(gameId);
  }

  function exitGame() {
    setSelectedGame(null);
    onGameChange(null);
  }

  if (activeGame) {
    return (
      <div className={`arcade game-world ${selectedGame}`}>
        <MemoryHeading sequence="004" title={activeGame.title} />

        <p className="arcade-introduction">{activeGame.description}</p>
        {selectedGame === "elder-realm" && <ElderRealm />}

        {selectedGame === "shadow-order" && <ShadowOrder />}
        <button
          type="button"
          className="explore-button"
          onClick={exitGame}
        >
          Return to Arcade
        </button>
      </div>
    );
  }
  return (
    <div className="arcade">
      <MemoryHeading sequence="004" title="Choose Your Destiny" />

      <p className="arcade-introduction">
        Two worlds. Two paths. One universe.
      </p>
      <div className="games-grid">
        {games.map((game) => (
          <article key={game.id} className={`game-card ${game.id}`}>
            <span className="game-symbol">{game.symbol}</span>

            <span className="game-realm">{game.realm}</span>

            <h3>{game.title}</h3>

            <span className="game-genre">{game.genre}</span>

            <p>{game.description}</p>
            <div className="game-mechanics">
              {game.mechanics.map((mechanic) => (
                <span key={mechanic} className="mechanic-tag">
                  {mechanic}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="enter-game-button"
              onClick={() => enterGame(game.id)}
            >
              Enter World
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Arcade;
