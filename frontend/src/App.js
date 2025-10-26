// App.js
import React, { useState } from "react";
import "./App.css";
import PropositionalLogic from "./components/PropositionalLogic";
import SetTheoryRelations from "./components/SetTheoryRelations";
import RecurrenceRelations from "./components/RecurrenceRelations";
import GraphTheory from "./components/GraphTheory";
import GroupTheory from "./components/GroupTheory";
import Dashboard from "./components/Dashboard";

function App() {
  const [systemData, setSystemData] = useState({
    trafficRules: [],
    vehicleGroups: {},
    accidentPredictions: [],
    graphResults: {},
    encryptionData: {},
  });

  const updateSystemData = (component, data) => {
    setSystemData((prev) => ({
      ...prev,
      [component]: data,
    }));
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🚦 Intelligent Traffic Management System</h1>
        <p>Using Discrete Mathematics Concepts</p>
      </header>

      <Dashboard systemData={systemData} />

      <div className="components-grid">
        <PropositionalLogic
          onUpdate={(data) => updateSystemData("trafficRules", data)}
        />
        <SetTheoryRelations
          onUpdate={(data) => updateSystemData("vehicleGroups", data)}
        />
        <RecurrenceRelations
          onUpdate={(data) => updateSystemData("accidentPredictions", data)}
        />
        <GraphTheory
          onUpdate={(data) => updateSystemData("graphResults", data)}
        />
        <GroupTheory
          onUpdate={(data) => updateSystemData("encryptionData", data)}
        />
      </div>
    </div>
  );
}

export default App;
