import { useState } from "react";

function GameCard({ game }) {
  const [extended, setExtended] = useState(false)

  return (
    <div className="col position-relative" onMouseEnter={() => setExtended(true)} onMouseLeave={() => setExtended(false)}>
      <img src={game.image} alt={game.title} className="card-image"/>
      
      <h5 className="card-title">{game.title}</h5>
      <h5 className="card-price">{game.price} zł</h5>

      {extended &&  
        <div className="extended-overlay position-absolute top-0 right-100">
          <h5 className="extended-card-title">{game.title}</h5>
          <h5 className="extended-card-year">Wydano: {game.year}</h5>
          <h5 className="extended-card-genre">{game.genre}</h5>
          <h5 className="extended-card-description">{game.description}</h5>
        </div>
      }
    </div>
  );
}

export default GameCard;
