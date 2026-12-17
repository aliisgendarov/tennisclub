import React from "react";
import "./InfoItem.css";

export default function InfoItem(props) {
  return (
    <section className="info-item">
      <img className="info-icon" src={props.info.icon} alt={props.info.title} />
      <h3>{props.info.title}</h3>
      <p>{props.info.description}</p>
    </section>
  );
}
