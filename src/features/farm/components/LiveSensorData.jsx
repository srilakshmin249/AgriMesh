
function LiveSensorData({ data }) {
  if (!data) {
    return (
      <div className="live-sensor-card">
        <h2>Live Sensor Data</h2>
        <p>Waiting for sensor data...</p>
      </div>
    );
  }

  return (
    <div className="live-sensor-card">
      <h2>Live Sensor Data</h2>

      <h3>Field Node (NODE_A)</h3>

      <div className="live-sensor-item">
        <span>Connection</span>
        <strong>{data.node1?.status ?? "N/A"}</strong>
      </div>

      <div className="live-sensor-item">
        <span>Soil Moisture (Raw ADC)</span>
        <strong>{data.node1?.soil_moisture_raw ?? "N/A"}</strong>
      </div>

      <div className="live-sensor-item">
        <span>Temperature</span>
        <strong>
          {data.node1?.temperature != null
            ? `${data.node1.temperature} °C`
            : "N/A"}
        </strong>
      </div>

      <div className="live-sensor-item">
        <span>Humidity</span>
        <strong>
          {data.node1?.humidity != null
            ? `${data.node1.humidity} %`
            : "N/A"}
        </strong>
      </div>

      <h3>Hazard Node (NODE_B)</h3>

      <div className="live-sensor-item">
        <span>Flame Sensor</span>
        <strong>{data.node2?.flame ?? "N/A"}</strong>
      </div>

      <div className="live-sensor-item">
        <span>Water Distance</span>
        <strong>
          {data.node2?.water_distance != null
            ? `${data.node2.water_distance} cm`
            : "N/A"}
        </strong>
      </div>
    </div>
  );
}

export default LiveSensorData;
