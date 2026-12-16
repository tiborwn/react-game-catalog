import SearchBar from "./SearchBar.jsx";
import GameCard from "./GameCard.jsx";
import { useState } from "react";
import GenreFilter from "./GenreFilter.jsx";

function GameCatalog({ games }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("")

  const results = games.filter((game) => 
    game.title.toLowerCase().includes(searchTerm.toLowerCase()) && (selectedGenre === "" || game.genre === selectedGenre)
  );

  const gameRows = [];
  for (let i = 0; i < results.length; i += 3) {
    gameRows.push(results.slice(i, i + 3));
  }

  function onFilterClick(genre) {
    setSelectedGenre(genre)
  }

  return (
    <div className="game-catalog">
      <div className="d-flex w-100 h-25 align-items-center mb-4 mt-4 gap-3">
        <h1>Produkty</h1>
        <SearchBar onSearchChange={(e) => setSearchTerm(e.target.value)} />
      </div>
      
      <GenreFilter games={games} selectedGenre={ selectedGenre } onFilterClick={onFilterClick}/>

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