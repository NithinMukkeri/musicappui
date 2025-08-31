import React, { useState, useContext } from "react";
import { MusicContext } from "../context/MusicContext";
import "../styles/form.css";

const EditForm = ({ track, onClose,onSuccess }) => {
  const { updateTrack } = useContext(MusicContext);
  const [form, setForm] = useState({
    title: track.title,
    artist: track.artist,
    duration: track.durationSeconds,
    genre: track.genre,
    file: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") setForm({ ...form, file: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateTrack(track.id, form);
    onSuccess(form);
    onClose();
  };

  return (
    <div className="modal">
      <form className="form" onSubmit={handleSubmit}>
        <h3>Edit Music Track</h3>
        <input name="title" value={form.title} onChange={handleChange} required />
        <input name="artist" value={form.artist} onChange={handleChange} required />
        <input name="duration" value={form.duration} onChange={handleChange} required />
        <input name="genre" value={form.genre} onChange={handleChange} />
        <input type="file" name="file" onChange={handleChange} />
        <div className="form-actions">
          <button type="submit">Update</button>
          <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default EditForm;
