// components/SetTheoryRelations.js
import React, { useState } from "react";

const SetTheoryRelations = ({ onUpdate }) => {
  const [vehicles, setVehicles] = useState([
    { id: 1, type: "car", category: "personal", priority: "normal" },
    { id: 2, type: "bus", category: "commercial", priority: "normal" },
    { id: 3, type: "truck", category: "commercial", priority: "normal" },
    { id: 4, type: "ambulance", category: "emergency", priority: "high" },
    { id: 5, type: "motorcycle", category: "personal", priority: "normal" },
  ]);

  const groupVehicles = () => {
    const groups = {
      personal: new Set(),
      commercial: new Set(),
      emergency: new Set(),
      byType: {},
      byPriority: {},
    };

    vehicles.forEach((vehicle) => {
      // Group by category
      groups[vehicle.category].add(vehicle.type);

      // Group by type
      if (!groups.byType[vehicle.type]) {
        groups.byType[vehicle.type] = new Set();
      }
      groups.byType[vehicle.type].add(vehicle.id);

      // Group by priority
      if (!groups.byPriority[vehicle.priority]) {
        groups.byPriority[vehicle.priority] = new Set();
      }
      groups.byPriority[vehicle.priority].add(vehicle.id);
    });

    // Convert Sets to Arrays for display
    const displayGroups = {};
    Object.keys(groups).forEach((key) => {
      if (groups[key] instanceof Set) {
        displayGroups[key] = Array.from(groups[key]);
      } else {
        displayGroups[key] = {};
        Object.keys(groups[key]).forEach((subKey) => {
          displayGroups[key][subKey] = Array.from(groups[key][subKey]);
        });
      }
    });

    onUpdate(displayGroups);
    return displayGroups;
  };

  const [groups, setGroups] = useState(null);

  const handleGrouping = () => {
    const result = groupVehicles();
    setGroups(result);
  };

  return (
    <div className="component-card">
      <div className="component-header">
        <h2>Vehicle Grouping</h2>
        <span className="unit-badge">Unit II: Set Theory & Relations</span>
      </div>

      <div className="vehicle-list">
        <h4>Current Vehicles:</h4>
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="intersection">
            Vehicle {vehicle.id}: {vehicle.type} ({vehicle.category}) -
            Priority: {vehicle.priority}
          </div>
        ))}
      </div>

      <button onClick={handleGrouping}>Group Vehicles</button>

      {groups && (
        <div className="grouping-results">
          <h4>Vehicle Groups:</h4>

          <div className="category-groups">
            <h5>By Category:</h5>
            {Object.entries(groups)
              .filter(([key]) =>
                ["personal", "commercial", "emergency"].includes(key)
              )
              .map(([category, types]) => (
                <div key={category}>
                  <strong>{category}:</strong> {types.join(", ")}
                </div>
              ))}
          </div>

          <div className="type-groups">
            <h5>By Type:</h5>
            {Object.entries(groups.byType || {}).map(([type, ids]) => (
              <div key={type}>
                <strong>{type}:</strong> Vehicles {Array.from(ids).join(", ")}
              </div>
            ))}
          </div>

          <div className="priority-groups">
            <h5>By Priority:</h5>
            {Object.entries(groups.byPriority || {}).map(([priority, ids]) => (
              <div key={priority}>
                <strong>{priority}:</strong> Vehicles{" "}
                {Array.from(ids).join(", ")}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SetTheoryRelations;
