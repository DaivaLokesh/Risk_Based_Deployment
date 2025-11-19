import React from "react";

const RiskGauge = ({ score, level }) => {
  return (
    <div className="risk-container">
      <h2>Risk Evaluation</h2>
      <div className={`risk-box ${level.toLowerCase()}`}>
        <h3>Score: {score}</h3>
        <h3>Level: {level}</h3>
      </div>
    </div>
  );
};

export default RiskGauge;
