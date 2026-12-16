function GenreFilter({ games, selectedGenre, onFilterClick }) {
    let genres = []

    games.forEach((game) => !genres.includes(game.genre) && genres.push(game.genre));

    console.log(selectedGenre)

    return (
        <div className="search-bar">
        <button
            onClick={() => onFilterClick("")}
            className={selectedGenre === "" ? "bg-primary" : ""}
        >
            Wszystkie
        </button>

        {genres.map((genre) => (
            <button
            key={genre}
            onClick={() => onFilterClick(genre)}
            className={selectedGenre === genre ? "bg-primary" : ""}
            >
            {genre}
            </button>
        ))}
        </div>
    );
}

export default GenreFilter;
