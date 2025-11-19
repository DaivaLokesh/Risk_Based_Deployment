import React from "react";

const MetricCard = ({ label, value }) => {
  return (
    <div className="metric-card">
      <h4>{label}</h4>
      <p>{value !== undefined ? value : "N/A"}</p>
    </div>
  );
};

export default MetricCard;
