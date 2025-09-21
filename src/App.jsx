import React, { useState } from "react";

function App() {
  const [videoId, setVideoId] = useState("dQw4w9WgXcQ"); // default video

  const handleChange = (e) => {
    // Extract video ID if full URL is pasted
    const url = e.target.value;
    let id = url;

    if (url.includes("v=")) {
      id = url.split("v=")[1].split("&")[0];
    } else if (url.includes("youtu.be/")) {
      id = url.split("youtu.be/")[1];
    }

    setVideoId(id);
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>YouTube Embed Player 🎥</h1>
      <input
        type="text"
        placeholder="Paste YouTube link or video ID"
        onChange={handleChange}
        style={{ padding: "0.5rem", width: "300px" }}
      />
      <div style={{ marginTop: "2rem" }}>
        <iframe
          width="640"
          height="360"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default App;
