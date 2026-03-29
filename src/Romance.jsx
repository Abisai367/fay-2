import React, { useEffect, useState } from "react";
import "./Romance.css";
import song from './assets/song.mp3'
import Images from './images.jsx'

const buildPoeticLines = () => {
  const she = "Fay";
  const me = "Abisai";
  const today = new Date().toDateString();

  const adjectives = ["radiant","gentle","fearless","delicate","brilliant","kind","soulful","magnetic","steadfast","velvet"];
  const nouns = ["smile","eyes","voice","laughter","presence","heartbeat","grace","touch","warmth","dreams"];
  const verbs = ["anchor","steady","brighten","soften","carry","lift","guide","heal","color","awaken"];
  const metaphors = ["a dawn that never forgets to arrive","a candle steady in the wind","home after wandering far"];
  const futures = ["build a life full of love","grow together every day","create beautiful memories"];
  const vows = ["I will love you forever.","I will always be there for you.","I will never stop choosing you."];
  const places = ["Chilchila", "our favorite place"];

  const templates = [
    "{i}. {she}, your {adj} {noun} {verb}s my soul; from {me} on {today}.",
    "{i}. {she}, you are {met}; and I, {me}, breathe easier knowing you.",
    "{i}. {she}, give me your hand and we will {future}. — {me}",
    "{i}. {she}, {vow} — always yours, {me}.",
    "{i}. {she}, in {place}, your {noun} felt {adj}; I knew I was home."
  ];

  let lines = [];
  for (let i = 1; i <= 200; i++) {
    let t = templates[i % templates.length];

    let line = t
      .replace("{i}", i)
      .replace("{she}", she)
      .replace("{me}", me)
      .replace("{today}", today)
      .replace("{adj}", adjectives[i % adjectives.length])
      .replace("{noun}", nouns[i % nouns.length])
      .replace("{verb}", verbs[i % verbs.length])
      .replace("{met}", metaphors[i % metaphors.length])
      .replace("{future}", futures[i % futures.length])
      .replace("{vow}", vows[i % vows.length])
      .replace("{place}", places[i % places.length]);

    lines.push(line);
  }

  return lines;
};

const  Romance = () => {
  const [lines] = useState(buildPoeticLines());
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
      <Images/> 
      <div className="text">
        {lines[index]}
      </div>
<br/>
      <audio autoPlay loop controls>
        <source src={song} type="audio/mp3" />
      </audio>
    </div>
  );
};

export default Romance;