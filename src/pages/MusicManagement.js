import React, { useState,useContext } from "react";
import MusicTable from "../components/MusicTable";
import UploadForm from "../components/UploadForm";
import { MusicContext } from "../context/MusicContext";

const MusicManagement = () => {
  const [showUpload, setShowUpload] = useState(false);
const [message, setMessage] = useState("");
const { addTrack } = useContext(MusicContext);
  const handleUploadSuccess = (form) => {
    addTrack(form);
    setShowUpload(false);
    setMessage(`✅ Track "${form.title}" uploaded successfully!`);

    setTimeout(() => setMessage(""), 2000);
  };
  const successOnUpdating=()=>{
    
  }
  return (
    <>
    {message && <div className="toast-messageg">{message}</div>}
    <div >
        <div className="name">
            <h2 >Manage Music Library</h2>
            <button className="upload-btn okay" onClick={() => setShowUpload(true)}>+ Upload Music Track</button>
      {showUpload && <UploadForm onClose={() => setShowUpload(false)} onSuccess={handleUploadSuccess}  />}
        </div>
      
      
      <p className="sub-heading">Available Tracks for Reels</p>
      <MusicTable />
    </div></>
  );
};

export default MusicManagement;
