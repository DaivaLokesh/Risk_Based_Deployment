import React from "react";

export default function RiskMeter({ score, level }) {
  return (
    <div className="card riskCard">
      <h2 className="cardTitle">Risk Score</h2>

      <div className="gaugeContainer">
        <div className="gauge">
          <div
            className="gaugeFill"
            style={{ transform: `rotate(${score * 180}deg)` }}
          ></div>
          <div className="gaugeCover">{score}</div>
        </div>
      </div>

      <p className={`riskLevel ${level.toLowerCase()}`}>{level}</p>
    </div>
  );
}
