import React, { createContext, useState, useEffect,useRef } from "react";

export const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
  const [tracks, setTracks] = useState([]);
const [currentTrackId, setCurrentTrackId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(new Audio());


  const playTrack = async (track) => {
    try {
      // if same track → toggle play/pause
      if (currentTrackId === track.id) {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          audioRef.current.play();
          setIsPlaying(true);
        }
        return;
      }

      // else load a new track
      const response = await fetch(`http://localhost:8080/api/music/file/${track.id}`);
      if (!response.ok) throw new Error("Failed to load track");

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      audioRef.current.src = url;
      audioRef.current.play();

      setCurrentTrackId(track.id);
      setIsPlaying(true);
    } catch (err) {
      console.error(err);
    }
  };

  // Fetch all tracks
  const fetchTracks = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/music");
      if (!res.ok) throw new Error("Failed to fetch tracks");
      const data = await res.json();
      setTracks(data);
    } catch (err) {
      console.error("Error fetching tracks:", err);
    }
  };

  useEffect(() => {
    fetchTracks();
  }, []);

  // Add track (upload)
  const addTrack = async (form) => {
    try {
      const formData = new FormData();
      if (form.file) formData.append("file", form.file);
      formData.append(
        "metadata",
        JSON.stringify({
          title: form.title,
          artist: form.artist,
          durationSeconds: Number(form.duration),
          genre: form.genre
        })
      );

      const res = await fetch("http://localhost:8080/api/music", {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      setTracks((prev) => [...prev, data]);
    } catch (err) {
      console.error("Error uploading track:", err);
    }
  };

  const updateTrack = async (id, form) => {
  try {
   

    const formData = new FormData();
   // required
    formData.append(
  "metadata",
  JSON.stringify({
    id: id,              
    title: form.title,
    artist: form.artist,
    durationSeconds: Number(form.duration),
    genre: form.genre
  })
);

    const res = await fetch("http://localhost:8080/api/music", {
      method: "PUT",
      body: formData
    });

    if (!res.ok) throw new Error("Failed to update track");

    const data = await res.json();
    setTracks((prev) => prev.map((t) => (t.id === data.id ? data : t)));
  } catch (err) {
    console.error("Error updating track:", err);
  }
};




  // Delete track
  const deleteTrack = async (id) => {
    try {
      await fetch(`http://localhost:8080/api/music/${id}`, { method: "DELETE" });
      setTracks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Error deleting track:", err);
    }
  };

  return (
    <MusicContext.Provider value={{ tracks, fetchTracks, addTrack, updateTrack, deleteTrack,currentTrackId, isPlaying, playTrack }}>
      {children}
    </MusicContext.Provider>
  );
};
