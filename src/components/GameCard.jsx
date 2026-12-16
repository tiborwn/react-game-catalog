import { useState } from "react";

function GameCard({ game }) {
  const [extended, setExtended] = useState(false)

  return (
    <div className={extended ? "game-card extended-card-background" : "game-card"} onMouseEnter={() => setExtended(true)} onMouseLeave={() => setExtended(false)}>
      <img src={game.image} alt={game.title} className={extended ? "extended-image" : "card-image"} height={400} width={300}/>
      
      <h5 className={extended ? "card-title-extended-none" : "card-title"}>{game.title}</h5>
      <h5 className={extended ? "card-price-extended-none" : "card-price"}>{game.price <= 0 ? "Za darmo" : `${game.price} zł`}</h5>

      {extended &&  
        <div className="extended-overlay">
          <h5 className="extended-card-title">{game.title}</h5>
          <h5 className="extended-card-year">Wydano: {game.year}</h5>
          <span className="tag">{game.genre}</span>
          <h5 className="extended-card-description">{game.description}</h5>
        </div>
      }
    </div>
  );
}

export default GameCard;
