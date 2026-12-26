
import React from "react";
import useFarmData from "./useFarmData";
import "./farm.css";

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

function FarmPage() {
  const {
    farmData: liveData,
    loading,
    error
  } = useFarmData("/api/sensors", 5000);

  const node1 = liveData?.node1;
  const connected = liveData?.hardware_connected === true;

  return (
    <div className="farm-dashboard">
      <div className="farm-header">
        <div>
          <h1>Farm Management</h1>
          <p>Monitor your farm through AgriMesh</p>
        </div>

        <span className="demo-badge">
          {connected ? "LIVE HARDWARE DATA" : "WAITING FOR HARDWARE"}
        </span>
      </div>

      {loading && <p>Loading sensor data...</p>}
      {error && <p>{error}</p>}

      <div className="farm-overview">
        <div className="farm-card">
          <h3>Soil Moisture (Raw ADC)</h3>
          <h2>{node1?.soil_moisture_raw ?? "--"}</h2>
          <p>Live Node 1 reading</p>
        </div>

        <div className="farm-card">
          <h3>Temperature</h3>
          <h2>
            {node1?.temperature != null
              ? `${node1.temperature} °C`
              : "--"}
          </h2>
          <p>Live DHT11 reading</p>
        </div>

        <div className="farm-card">
          <h3>Humidity</h3>
          <h2>
            {node1?.humidity != null
              ? `${node1.humidity} %`
              : "--"}
          </h2>
          <p>Live DHT11 reading</p>
        </div>

        <div className="farm-card">
          <h3>Gateway Connection</h3>
          <h2>{connected ? "CONNECTED" : "WAITING"}</h2>
          <p>ESP32 Gateway USB Serial Status</p>
        </div>
      </div>

      <SoilMoistureGauge value={node1?.soil_moisture_raw} />
<SoilMoistureAlert value={node1?.soil_moisture_raw} />

      <IrrigationControl />
      <NodeConnectivity />
      <FarmActivityLog />
      <WeatherMonitoring />
      <FarmZoneManagement />
      <CropSoilRecommendations moisture={null} />
      <FarmReports />

      <LiveSensorData data={liveData} />
    </div>
  );
}

export default FarmPage;
