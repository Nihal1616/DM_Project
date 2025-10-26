// components/Dashboard.js
import React from "react";

const Dashboard = ({ systemData }) => {
  const getSystemStatus = () => {
    const violations = systemData.trafficRules
      ? Object.values(systemData.trafficRules).filter((v) => v).length
      : 0;

    const accidentRisk =
      systemData.accidentPredictions?.trend === "increasing" ? "high" : "low";

    return {
      violations,
      accidentRisk,
      routesOptimized: systemData.graphResults?.shortestPath ? 1 : 0,
      dataEncrypted: systemData.encryptionData?.encrypted ? 1 : 0,
      vehiclesGrouped: systemData.vehicleGroups
        ? Object.keys(systemData.vehicleGroups).length
        : 0,
    };
  };

  const status = getSystemStatus();

  return (
    <div className="component-card" style={{ gridColumn: "1 / -1" }}>
      <div className="component-header">
        <h2>System Dashboard</h2>
        <span className="unit-badge">Real-time Monitoring</span>
      </div>

      <div
        className="dashboard-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div
          className="dashboard-item"
          style={{
            padding: "15px",
            background: status.violations > 0 ? "#ffebee" : "#e8f5e8",
            border: `2px solid ${
              status.violations > 0 ? "#f44336" : "#4CAF50"
            }`,
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>Traffic Violations</h3>
          <div className={status.violations > 0 ? "violation" : "safe"}>
            {status.violations} Active
          </div>
        </div>

        <div
          className="dashboard-item"
          style={{
            padding: "15px",
            background: status.accidentRisk === "high" ? "#fff3e0" : "#e8f5e8",
            border: `2px solid ${
              status.accidentRisk === "high" ? "#FF9800" : "#4CAF50"
            }`,
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>Accident Risk</h3>
          <div className={status.accidentRisk === "high" ? "warning" : "safe"}>
            {status.accidentRisk.toUpperCase()}
          </div>
        </div>

        <div
          className="dashboard-item"
          style={{
            padding: "15px",
            background: "#e3f2fd",
            border: "2px solid #2196F3",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>Routes Optimized</h3>
          <div>{status.routesOptimized}</div>
        </div>

        <div
          className="dashboard-item"
          style={{
            padding: "15px",
            background: "#f3e5f5",
            border: "2px solid #9C27B0",
            borderRadius: "8px",
            textAlign: "center",
          }}
        >
          <h3>Data Protected</h3>
          <div>{status.dataEncrypted ? "✅" : "❌"}</div>
        </div>
      </div>

      <div
        className="system-summary"
        style={{
          marginTop: "20px",
          padding: "15px",
          background: "#f5f5f5",
          borderRadius: "5px",
        }}
      >
        <h4>System Summary:</h4>
        <p>
          The intelligent traffic management system is currently monitoring all
          discrete mathematics components:
        </p>
        <ul>
          <li>Propositional Logic: Traffic rule verification</li>
          <li>Set Theory: Vehicle grouping and classification</li>
          <li>Recurrence Relations: Accident pattern prediction</li>
          <li>Graph Theory: Signal optimization and route planning</li>
          <li>Group Theory: Data encryption and security</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
