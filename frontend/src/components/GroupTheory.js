// components/GroupTheory.js
import React, { useState } from "react";

const GroupTheory = ({ onUpdate }) => {
  const [vehicleData, setVehicleData] = useState({
    licensePlate: "ABC123",
    vehicleType: "car",
    owner: "John Doe",
    registration: "2024XYZ",
  });

  // Simple XOR encryption using group theory concepts
  const encryptData = (data, key) => {
    let encrypted = "";
    for (let i = 0; i < data.length; i++) {
      const charCode = data.charCodeAt(i) ^ key.charCodeAt(i % key.length);
      encrypted += String.fromCharCode(charCode);
    }
    return btoa(encrypted); // Base64 encode
  };

  const decryptData = (encryptedData, key) => {
    const decoded = atob(encryptedData);
    let decrypted = "";
    for (let i = 0; i < decoded.length; i++) {
      const charCode = decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length);
      decrypted += String.fromCharCode(charCode);
    }
    return decrypted;
  };

  const [encryptionResult, setEncryptionResult] = useState(null);

  const handleEncryption = () => {
    const dataString = JSON.stringify(vehicleData);
    const encryptionKey = "traffic2024";

    const encrypted = encryptData(dataString, encryptionKey);
    const decrypted = decryptData(encrypted, encryptionKey);

    const result = {
      original: vehicleData,
      encrypted,
      decrypted: JSON.parse(decrypted),
      key: encryptionKey,
      verified: JSON.stringify(vehicleData) === decrypted,
    };

    setEncryptionResult(result);
    onUpdate(result);
  };

  return (
    <div className="component-card">
      <div className="component-header">
        <h2>Vehicle Data Encryption</h2>
        <span className="unit-badge">Unit V: Group Theory</span>
      </div>

      <div className="vehicle-data">
        <h4>Vehicle Information:</h4>
        <div>License Plate: {vehicleData.licensePlate}</div>
        <div>Type: {vehicleData.vehicleType}</div>
        <div>Owner: {vehicleData.owner}</div>
        <div>Registration: {vehicleData.registration}</div>
      </div>

      <button onClick={handleEncryption}>Encrypt Vehicle Data</button>

      {encryptionResult && (
        <div className="encryption-results">
          <h4>Encryption Results:</h4>

          <div className="original-data">
            <strong>Original Data:</strong>
            <pre>{JSON.stringify(encryptionResult.original, null, 2)}</pre>
          </div>

          <div className="encrypted-data">
            <strong>Encrypted (Base64):</strong>
            <div
              style={{
                wordBreak: "break-all",
                background: "#f5f5f5",
                padding: "10px",
                fontSize: "0.9em",
              }}
            >
              {encryptionResult.encrypted}
            </div>
          </div>

          <div className="decryption-verification">
            <strong>Decryption Verified:</strong>
            <span className={encryptionResult.verified ? "safe" : "violation"}>
              {encryptionResult.verified ? "✅ SUCCESS" : "❌ FAILED"}
            </span>
          </div>

          <div className="group-theory-info">
            <h5>Group Theory Concepts Applied:</h5>
            <ul>
              <li>XOR operation forms an Abelian group</li>
              <li>Closure: a ⊕ b is always in the set</li>
              <li>Associativity: (a ⊕ b) ⊕ c = a ⊕ (b ⊕ c)</li>
              <li>Identity element: a ⊕ 0 = a</li>
              <li>Inverse: a ⊕ a = 0</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupTheory;
