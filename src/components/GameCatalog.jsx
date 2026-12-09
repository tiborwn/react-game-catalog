import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import { useState } from "react";

function GameCatalog({ games }) {
  const [filteredGames, setFilteredGames] = useState(games);

  const onSearchChange = (event) => {
    const searchTerm = event.target.value.toLowerCase();

    const results = games.filter((game) =>
      game.title.toLowerCase().includes(searchTerm)
    );

    setFilteredGames(results);
  };
  return (
    <div className="game-catalog">
      <SearchBar onSearchChange={onSearchChange}/>
      <div className="container">
        <div className="row">
          {filteredGames.map((value, index) => (
            <GameCard game={value} className="" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default GameCatalog;
