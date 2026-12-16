import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  // TODO: dopracować układ strony (nagłówek, odstępy)

  return (
    <div className="container">
      <GameCatalog games={games} />
    </div>
  );
}

export default App;
