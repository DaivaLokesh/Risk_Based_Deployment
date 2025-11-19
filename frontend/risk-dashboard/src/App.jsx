import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1 className="title">Dynamic Risk-Based CI/CD Deployment</h1>
      <Dashboard />
    </div>
  );
}

export default App;
