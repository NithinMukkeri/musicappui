import React, { useState} from "react";

import "../styles/form.css";

const UploadForm = ({ onClose,onSuccess }) => {
  
  const [form, setForm] = useState({ title: "", artist: "", duration: "", genre: "", file: null });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") setForm({ ...form, file: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onSuccess(form)
    onClose();
  };

  return (
    <div className="modal">
      <form className="form" onSubmit={handleSubmit}>
        <h3>Upload Music Track</h3>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
        <input name="artist" placeholder="Artist" value={form.artist} onChange={handleChange} required />
        <input name="duration" placeholder="Duration (seconds)" value={form.duration} onChange={handleChange} required />
        <input name="genre" placeholder="Genre" value={form.genre} onChange={handleChange} />
        <input type="file" name="file" onChange={handleChange} required />
        <div className="form-actions">
          <button type="submit">Upload</button>
          <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default UploadForm;
