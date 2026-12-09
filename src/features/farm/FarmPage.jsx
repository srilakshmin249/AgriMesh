import React from "react";
import { farmData, soilMoistureHistory } from "./farmData";
import "./farm.css";

function FarmPage() {
  return (
    <div className="farm-dashboard">
      <div className="farm-header">
        <div>
          <h1>Farm Management</h1>
          <p>Monitor your farm through AgriMesh</p>
        </div>
        <span className="demo-badge">DEMO DATA</span>
      </div>

      <div className="farm-overview">
        <div className="farm-card">
          <h3>Soil Moisture</h3>
          <h2>{farmData.soilMoisture}%</h2>
          <p>Current moisture level</p>
        </div>

        <div className="farm-gauge-section">
  <SoilMoistureGauge value={farmData.soilMoisture} />
</div>

<SoilMoistureAlert value={farmData.soilMoisture} />

<IrrigationControl />

<NodeConnectivity />

<FarmActivityLog />

<WeatherMonitoring />

<FarmZoneManagement />

<CropSoilRecommendations moisture={farmData.soilMoisture} />

<FarmReports />

<LiveSensorData data={null} />

        <div className="farm-card">
          <h3>Irrigation Status</h3>
          <h2>{farmData.irrigationStatus}</h2>
          <p>Current irrigation state</p>
        </div>

        <div className="farm-card">
          <h3>Sensor Node</h3>
          <h2>{farmData.nodeId}</h2>
          <p>Farm monitoring node</p>
        </div>

        <div className="farm-card">
          <h3>Last Updated</h3>
          <h2>{farmData.lastUpdated}</h2>
          <p>Latest demo reading</p>
        </div>
      </div>

      <div className="farm-card farm-history">
        <h2>Soil Moisture History</h2>

        {soilMoistureHistory.map((item) => (
          <div className="history-row" key={item.time}>
            <span>{item.time}</span>
            <div className="history-bar">
              <div style={{ width: `${item.moisture}%` }} />
            </div>
            <strong>{item.moisture}%</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FarmPage;

import SoilMoistureGauge from "./components/SoilMoistureGauge";

import IrrigationControl from "./components/IrrigationControl";

import SoilMoistureAlert from "./components/SoilMoistureAlert";

import NodeConnectivity from "./components/NodeConnectivity";

import LiveSensorData from "./components/LiveSensorData";

import FarmActivityLog from "./components/FarmActivityLog";

import WeatherMonitoring from "./components/WeatherMonitoring";

import FarmZoneManagement from "./components/FarmZoneManagement";

import CropSoilRecommendations from "./components/CropSoilRecommendations";

import FarmReports from "./components/FarmReports";