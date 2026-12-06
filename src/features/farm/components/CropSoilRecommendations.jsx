function CropSoilRecommendations({ moisture = 42 }) {
  const getRecommendation = () => {
    if (moisture < 30) {
      return {
        title: "Low Soil Moisture",
        status: "Attention Required",
        message: "Soil moisture is low. Check whether irrigation is needed.",
        action: "Monitor soil and consider irrigation.",
        className: "recommendation-low",
      };
    }

    if (moisture < 70) {
      return {
        title: "Moderate Soil Moisture",
        status: "Normal",
        message: "Soil moisture is within the moderate range.",
        action: "Continue regular soil monitoring.",
        className: "recommendation-moderate",
      };
    }

    return {
      title: "High Soil Moisture",
      status: "Monitor",
      message: "Soil moisture is high.",
      action: "Monitor for excess water.",
      className: "recommendation-high",
    };
  };

  const recommendation = getRecommendation();

  return (
    <div className={`recommendation-card ${recommendation.className}`}>
      <h2>Crop & Soil Recommendations</h2>
      <span className="recommendation-status">
        {recommendation.status}
      </span>
      <h3>{recommendation.title}</h3>
      <p>{recommendation.message}</p>
      <strong>{recommendation.action}</strong>
      <p className="recommendation-note">
        Demo recommendations based on soil moisture only.
      </p>
    </div>
  );
}

export default CropSoilRecommendations;