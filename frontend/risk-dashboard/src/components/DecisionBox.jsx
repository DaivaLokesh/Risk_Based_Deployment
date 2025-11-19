import React from "react";

export default function DecisionBox({ decision }) {
  return (
    <div className="card decision-box">
      <h2>Deployment Decision</h2>
      <p>{decision}</p>
    </div>
  );
}
