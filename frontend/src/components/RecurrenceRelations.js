// components/RecurrenceRelations.js
import React, { useState } from "react";

const RecurrenceRelations = ({ onUpdate }) => {
  const [accidentData, setAccidentData] = useState({
    previousAccidents: [5, 8, 12, 15, 18],
    timePeriod: "monthly",
  });

  const predictAccidents = () => {
    const { previousAccidents } = accidentData;

    // Use recurrence relation: A(n) = 2*A(n-1) - A(n-2) + random factor
    const predictions = [...previousAccidents];

    for (
      let i = previousAccidents.length;
      i < previousAccidents.length + 3;
      i++
    ) {
      const nextPrediction =
        2 * predictions[i - 1] - predictions[i - 2] + (Math.random() * 4 - 2); // Random factor between -2 and +2

      predictions.push(Math.max(0, Math.round(nextPrediction)));
    }

    const result = {
      historical: previousAccidents,
      predicted: predictions.slice(previousAccidents.length),
      trend:
        predictions[predictions.length - 1] >
        predictions[predictions.length - 2]
          ? "increasing"
          : "decreasing",
    };

    onUpdate(result);
    return result;
  };

  const [predictions, setPredictions] = useState(null);

  return (
    <div className="component-card">
      <div className="component-header">
        <h2>Accident Pattern Prediction</h2>
        <span className="unit-badge">Unit III: Recurrence Relations</span>
      </div>

      <div className="accident-data">
        <h4>Historical Accident Data (last 5 periods):</h4>
        <div>{accidentData.previousAccidents.join(" → ")}</div>
      </div>

      <button onClick={() => setPredictions(predictAccidents())}>
        Predict Accident Patterns
      </button>

      {predictions && (
        <div className="prediction-results">
          <h4>Accident Predictions:</h4>
          <div className="historical">
            <strong>Historical:</strong> {predictions.historical.join(", ")}
          </div>
          <div className="predicted">
            <strong>Next 3 predictions:</strong>{" "}
            {predictions.predicted.join(", ")}
          </div>
          <div className={`trend ${predictions.trend}`}>
            <strong>Trend:</strong> {predictions.trend.toUpperCase()}
          </div>

          <div className="risk-assessment">
            <h5>Risk Assessment:</h5>
            {predictions.predicted[0] > 15 ? (
              <div className="violation">🚨 HIGH RISK - Increase patrols</div>
            ) : predictions.predicted[0] > 10 ? (
              <div className="warning">⚠️ MEDIUM RISK - Monitor closely</div>
            ) : (
              <div className="safe">✅ LOW RISK - Normal operations</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default RecurrenceRelations;
