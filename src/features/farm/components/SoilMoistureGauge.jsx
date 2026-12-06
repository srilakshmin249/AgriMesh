function SoilMoistureGauge({ value = 42 }) {
  const moisture = Math.min(100, Math.max(0, value));

  return (
    <div className="moisture-gauge-card">
      <h3>Soil Moisture Level</h3>

      <div
        className="moisture-gauge"
        style={{
          background: `conic-gradient(#00D9F5 ${moisture * 3.6}deg, #173A56 0deg)`
        }}
      >
        <div className="moisture-gauge-inner">
          <h2>{moisture}%</h2>
          <span>Moisture</span>
        </div>
      </div>

      <p className="moisture-gauge-status">
        {moisture < 30
          ? "Low moisture"
          : moisture < 70
          ? "Moderate moisture"
          : "High moisture"}
      </p>
    </div>
  );
}

export default SoilMoistureGauge;