import React from "react";

import "./Navi.css";
import logo from "../../Images/tennis_ball_logo.png";

const links = [
  { id: 1, title: "Home", active: true },
  { id: 2, title: "About", active: false },
  { id: 3, title: "Programs", active: false },
  { id: 4, title: "Contact", active: false },
];

export default function Navi() {
  return (
    <nav className="navi">
      <div className="navi-logo">
        <img className="navi-ball" src={logo} alt="Tennis Club logo" />
        <span>Tennis Club</span>
      </div>

      <ul className="navi-links">
        {
        links.map((link) => (
          <li key={link.id}>
            <a href={"#" + link.title.toLowerCase()} className={link.active ? "active" : ""}>
              { 
                link.title
              }
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
