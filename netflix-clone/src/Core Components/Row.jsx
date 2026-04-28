import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

function Row({ title }) {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    setMovies([
      { id: 1, image: "/img1.jpg" },
      { id: 2, image: "/img2.jpg" },
    ]);
  }, []);

  return (
    <div>
      <h2>{title}</h2>
      <div className="row">
        {movies.map((m) => (
          <MovieCard key={m.id} movie={m} />
        ))}
      </div>
    </div>
  );
}
export default Row;