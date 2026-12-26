
function SoilMoistureAlert({ value }) {
  const hasReading = value !== null && value !== undefined;

  const isDry = hasReading && value >= 2800;

  const status = !hasReading
    ? {
        title: "Waiting for Sensor Data",
        message: "No soil moisture reading available.",
        className: "alert-moderate",
      }
    : isDry
    ? {
        title: "Dry Soil Detected",
        message: "Soil is dry. Monitor the soil condition.",
        className: "alert-low",
      }
    : {
        title: "Normal Soil Condition",
        message: "Soil moisture reading is within the normal range.",
        className: "alert-high",
      };

  return (
    <div className={`soil-alert-card ${status.className}`}>
      <h3>{status.title}</h3>
      <p>{status.message}</p>
      <strong>
        Current Raw ADC: {hasReading ? Math.round(value) : "--"}
      </strong>
    </div>
  );
}

export default SoilMoistureAlert;
