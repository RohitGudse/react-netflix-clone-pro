import { useNavigate } from "react-router-dom";

function MovieCard({ movie }) {
  const navigate = useNavigate();

  return (
    <div onClick={() => navigate(`/player/${movie.id}`)}>
      <img src={movie.image} alt={movie.title} />
    </div>
  );
}
export default MovieCard;