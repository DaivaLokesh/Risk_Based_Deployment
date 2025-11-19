import React, { useState } from "react";
import MetricCard from "./MetricCard";
import RiskGauge from "./RiskGauge";

const Dashboard = () => {
  const [data, setData] = useState(null);

  const runSimulation = async () => {
    try {
      const response = await fetch("http://localhost:8000/run-cycle");
      const result = await response.json();
      setData(result);
    } catch (err) {
      console.error("Fetch failed:", err);
    }
  };

  const resetSimulation = async () => {
    try {
      await fetch("http://localhost:8000/reset-cycle");
      setData(null);
    } catch (err) {
      console.error("Reset failed:", err);
    }
  };

  return (
    <div className="dashboard">
      <button onClick={runSimulation}>Run CI/CD Cycle</button>
      <button onClick={resetSimulation}>Reset Cycle</button>

      {data ? (
        <>
          <div className="metrics">
            {Object.entries(data.pipeline).map(([key, value]) => (
              <MetricCard key={key} label={key} value={value} />
            ))}
          </div>

          <RiskGauge score={data.risk_score} level={data.risk_level} />

          <div className="decision-box">
            <h2>Final Decision:</h2>
            <p>{data.decision}</p>
          </div>

          <div className="json-output">
            <h2>Full Backend JSON:</h2>
            <pre>{JSON.stringify(data, null, 2)}</pre>
          </div>
        </>
      ) : (
        <p>Click "Run CI/CD Cycle" to simulate</p>
      )}
    </div>
  );
};

export default Dashboard;
