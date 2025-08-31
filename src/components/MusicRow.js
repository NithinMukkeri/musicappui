
import React, { useContext } from "react"; // Fix useContext
import { MusicContext } from "../context/MusicContext";
import { FaPlay, FaEdit, FaTrash ,FaPause} from "react-icons/fa"; // Fix icons
const MusicRow = ({ track, index, onEdit,onDelete }) => {
  const { deleteTrack } = useContext(MusicContext);
    const { currentTrackId, isPlaying, playTrack } = useContext(MusicContext);

  const isCurrent = currentTrackId === track.id;

  return (
    <tr className="fade-in">
      <td>{index}</td>
      <td>{track.title}</td>
      <td>{track.artist}</td>
      <td>{track.durationSeconds}</td>
      <td>{track.genre}</td>
      <td>
      <button className="icon-btn" onClick={() => playTrack(track)}>
          {isCurrent && isPlaying ? <FaPause /> : <FaPlay />}
        </button>
        <button className="icon-btn" onClick={() => onEdit(track)}><FaEdit /></button>
        <button className="icon-btn" onClick={() => onDelete(track.id, track.title)}><FaTrash /></button>
      </td>
    </tr>
  );
};

export default MusicRow;
