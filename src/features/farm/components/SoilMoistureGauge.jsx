
function SoilMoistureGauge({ value }) {
  const hasReading = value !== null && value !== undefined;
  const isDry = hasReading && value >= 2800;

  return (
    <div className="moisture-gauge-card">
      <h3>Soil Moisture Sensor</h3>

      <div
        className="moisture-gauge"
        style={{
          background: hasReading
            ? `conic-gradient(${isDry ? "#FF9F43" : "#00D9F5"} 360deg, #173A56 0deg)`
            : "#173A56"
        }}
      >
        <div className="moisture-gauge-inner">
          <h2>{hasReading ? Math.round(value) : "--"}</h2>
          <span>Raw ADC</span>
        </div>
      </div>

      <p className="moisture-gauge-status">
        {!hasReading
          ? "Waiting for sensor data"
          : isDry
          ? "Dry soil detected"
          : "Normal soil reading"}
      </p>
    </div>
  );
}

export default SoilMoistureGauge;
