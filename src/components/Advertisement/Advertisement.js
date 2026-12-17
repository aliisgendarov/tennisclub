import React from "react";
import bannerImg from "../../Images/NeonTennisGearonCourt.png";
import "./Advertisement.css";

export default function Advertisement() {
  return (
    <section className="advertisement" style={{ backgroundImage: `url(${bannerImg})` }}>
      <div className="advertisement-content">
        <h1>Welcome to Tennis Club</h1>
        <p>Play, train and improve your tennis skills with our friendly community.</p>
        <button className="join-btn">Join the Club</button>
      </div>
    </section>
  );
}