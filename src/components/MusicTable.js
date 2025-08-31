import React, { useContext,useState } from "react";
import { MusicContext } from "../context/MusicContext";
import MusicRow from "./MusicRow";
import EditForm from "./EditForm";
import "../styles/table.css";

const MusicTable = () => {
  const { tracks,deleteTrack} = useContext(MusicContext);
 const [showEdit, setShowEdit] = useState(false);
 const [editingTrack, setEditingTrack] = useState(null);
 const [message, setMessage] = useState("");
  const handleDelete = (id, title) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete track "${title}"?`);
    if (confirmDelete) {
    deleteTrack(id);
    setMessage(`✅ Track "${title}" deleted (id: ${id})`);

    setTimeout(() => setMessage(""), 2000); // auto clear after 2 sec
    }
  };
  return (
    <>
     {message && (
        <div className="toast-message">{message}</div>
      )}
    <table className="music-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Music Title</th>
          <th>Artist</th>
          <th>Duration</th>
          <th>Genre</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tracks.map((track, index) => (
    <MusicRow
      key={track.id}
      track={track}
      index={index + 1}
      onEdit={(track) => setEditingTrack(track)} // pass edit handler
      onDelete={handleDelete} 
    />
  ))}
      </tbody>
    </table>
  {editingTrack && (
        <EditForm
          track={editingTrack}
          onClose={() => setEditingTrack(null)}
           onSuccess={(updatedTrack) => {
            setEditingTrack(null);
            setMessage(`✏️ Track "${updatedTrack.title}" updated successfully!`);
          }}
        />
      )}
      </>
  );
};

export default MusicTable;
