function SoilMoistureAlert({ value = 42 }) {
  const getStatus = () => {
    if (value < 30) {
      return {
        title: "Low Soil Moisture",
        message: "Soil moisture is low. Irrigation may be required.",
        className: "alert-low",
      };
    }

    if (value < 70) {
      return {
        title: "Moderate Soil Moisture",
        message: "Soil moisture is within the moderate range.",
        className: "alert-moderate",
      };
    }

    return {
      title: "High Soil Moisture",
      message: "Soil moisture is high. Monitor the soil condition.",
      className: "alert-high",
    };
  };

  const status = getStatus();

  return (
    <div className={`soil-alert-card ${status.className}`}>
      <h3>{status.title}</h3>
      <p>{status.message}</p>
      <strong>Current Level: {value}%</strong>
    </div>
  );
}

export default SoilMoistureAlert;