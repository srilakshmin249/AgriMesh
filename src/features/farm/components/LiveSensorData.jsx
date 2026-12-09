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

      <div className="live-sensor-item">
        <span>Node ID</span>
        <strong>{data.node_id ?? "N/A"}</strong>
      </div>

      <div className="live-sensor-item">
        <span>Soil Moisture</span>
        <strong>
          {data.soil_moisture ?? "N/A"}
          {data.soil_moisture != null ? "%" : ""}
        </strong>
      </div>

      <div className="live-sensor-item">
        <span>Irrigation Status</span>
        <strong>{data.irrigation_status ?? "N/A"}</strong>
      </div>

      <div className="live-sensor-item">
        <span>Last Received</span>
        <strong>{data.timestamp ?? "N/A"}</strong>
      </div>
    </div>
  );
}

export default LiveSensorData;