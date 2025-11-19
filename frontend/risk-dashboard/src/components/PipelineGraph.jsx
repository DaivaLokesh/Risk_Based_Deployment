import React from "react";

const PipelineGraph = ({ pipeline }) => {
  return (
    <div className="pipeline-graph">
      <h2>Pipeline Metrics Graph</h2>

      <div className="bars">
        <div className="bar" style={{ height: pipeline.passed * 1.2 }}>
          Passed
        </div>
        <div className="bar failed" style={{ height: pipeline.failed * 10 }}>
          Failed
        </div>
      </div>
    </div>
  );
};

export default PipelineGraph;
