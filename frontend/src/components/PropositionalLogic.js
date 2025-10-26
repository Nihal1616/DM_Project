// components/PropositionalLogic.js
import React, { useState } from "react";

const PropositionalLogic = ({ onUpdate }) => {
  const [vehicleSignals, setVehicleSignals] = useState({
    vehicleMoving: false,
    lightRed: false,
    overspeeding: false,
    emergency: false,
    wrongLane: false,
    avoidingObstacle: false,
    seatBeltFastened: false,
  });

  const [violations, setViolations] = useState({});

  const rules = {
    redLight: (signals) => !signals.vehicleMoving || !signals.lightRed,
    speedLimit: (signals) => !signals.overspeeding || signals.emergency,
    laneDiscipline: (signals) => !signals.wrongLane || signals.avoidingObstacle,
    seatBelt: (signals) => signals.seatBeltFastened || !signals.vehicleMoving,
  };

  const verifyTrafficRules = () => {
    const newViolations = {};
    Object.entries(rules).forEach(([ruleName, ruleLogic]) => {
      newViolations[ruleName] = !ruleLogic(vehicleSignals);
    });

    setViolations(newViolations);
    onUpdate(newViolations);
  };

  const handleSignalChange = (signal) => {
    setVehicleSignals((prev) => ({
      ...prev,
      [signal]: !prev[signal],
    }));
  };

  return (
    <div className="component-card">
      <div className="component-header">
        <h2>Traffic Rule Verification</h2>
        <span className="unit-badge">Unit I: Propositional Logic</span>
      </div>

      <div className="signal-controls">
        <h4>Vehicle Signals:</h4>
        {Object.entries(vehicleSignals).map(([signal, value]) => (
          <label key={signal} style={{ display: "block", margin: "5px 0" }}>
            <input
              type="checkbox"
              checked={value}
              onChange={() => handleSignalChange(signal)}
            />
            {signal.replace(/([A-Z])/g, " $1").toLowerCase()}
          </label>
        ))}
      </div>

      <button onClick={verifyTrafficRules}>Verify Traffic Rules</button>

      <div className="verification-results">
        <h4>Rule Violations:</h4>
        {Object.entries(violations).map(([rule, isViolated]) => (
          <div key={rule} className={isViolated ? "violation" : "safe"}>
            {rule.replace(/([A-Z])/g, " $1")}:{" "}
            {isViolated ? "❌ VIOLATION" : "✅ SAFE"}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PropositionalLogic;
