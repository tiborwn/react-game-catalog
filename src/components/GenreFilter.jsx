function GenreFilter({ games, selectedGenre, onFilterClick }) {
    let genres = []

    games.forEach((game) => !genres.includes(game.genre) && genres.push(game.genre));

    console.log(selectedGenre)

    return (
        <div className="genre-filter">
        <button
            onClick={() => onFilterClick("")}
            className={selectedGenre === "" ? "active" : ""}
        >
            Wszystkie
        </button>

        {genres.map((genre) => (
            <button
            key={genre}
            onClick={() => onFilterClick(genre)}
            className={selectedGenre === genre ? "active" : ""}
            >
            {genre}
            </button>
        ))}
        </div>
    );
}

export default GenreFilter;
