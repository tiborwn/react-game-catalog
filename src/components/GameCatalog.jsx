import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import { useState } from "react";

function GameCatalog({ games }) {
  const [searchTerm, setSearchTerm] = useState("");

  const results = games.filter((game) =>
    game.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const gameRows = [];
  for (let i = 0; i < results.length; i += 3) {
    gameRows.push(results.slice(i, i + 3));
  }

  return (
    <div className="game-catalog">
      <div className="d-flex w-100 h-25 align-items-center mb-4 mt-4 gap-3">
        <h1>Produkty</h1>
        <SearchBar onSearchChange={(e) => setSearchTerm(e.target.value)} />
      </div>

      <div className="container">
        {gameRows.map((gameRow, index) => (
          <div className="game-row mb-4" key={index}>
            {gameRow.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default GameCatalog;