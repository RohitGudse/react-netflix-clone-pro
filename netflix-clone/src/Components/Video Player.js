import { useParams } from "react-router-dom";

function PlayerPage() {
  const { id } = useParams();

  return (
    <div>
      <h2>Playing Video {id}</h2>
      <video width="800" controls>
        <source src={`/videos/${id}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}

export default PlayerPage;