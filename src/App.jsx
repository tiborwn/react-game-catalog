import GameCatalog from "./components/GameCatalog.jsx";
import { games } from "./data/games.js";

function App() {
  return (
    <div className="container">
      <GameCatalog games={games} />
    </div>
  );
}

export default App;
