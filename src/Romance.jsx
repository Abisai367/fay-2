import React, { useEffect, useState } from "react";
import "./Romance.css";
import song from "./assets/song.mp3";
import Images from "./images.jsx";

// 🔥 Generate unique romantic lines
const buildPoeticLines = () => {
  const she = "Fay";
  const me = "Abisai";

  const adjectives = ["beautiful","gentle","strong","lovely","sweet","kind","amazing","bright","soft","golden"];
  const nouns = ["smile","eyes","voice","laugh","heart","touch","love","presence","soul","kiss"];
  const verbs = ["warms","heals","fills","brightens","touches","holds","guides","lifts"];
  const places = ["Chilchila", "under the stars", "beside me", "in silence", "in my dreams"];

  const lines = new Set();

  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

  while (lines.size < 500) {
    const line = `${she}, your ${rand(adjectives)} ${rand(nouns)} ${rand(verbs)} my heart. — ${me}`;
    lines.add(line);
  }

  return Array.from(lines);
};

const Romance = () => {
  const [lines] = useState(() => buildPoeticLines());
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % lines.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [lines]);

  return (
    <div className="container">
      <div className="particles"></div>

      {/* Images component */}
      <Images />

      {/* Romantic text */}
      <div className="text">
        {lines[index]}
      </div>

      {/* Music */}
      <audio controls autoPlay loop>
        <source src={song} type="audio/mp3" />
      </audio>
    </div>
  );
};

export default Romance;