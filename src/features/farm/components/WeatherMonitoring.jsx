function WeatherMonitoring() {
  const weatherData = {
    temperature: 28,
    humidity: 65,
    rainfall: "No Rain",
    condition: "Partly Cloudy",
  };

  return (
    <div className="weather-card">
      <h2>Weather Monitoring</h2>
      <p className="weather-subtitle">
        Current farm weather overview
      </p>

      <div className="weather-grid">
        <div className="weather-item">
          <span>Temperature</span>
          <h3>{weatherData.temperature}°C</h3>
        </div>

        <div className="weather-item">
          <span>Air Humidity</span>
          <h3>{weatherData.humidity}%</h3>
        </div>

        <div className="weather-item">
          <span>Rainfall</span>
          <h3>{weatherData.rainfall}</h3>
        </div>

        <div className="weather-item">
          <span>Condition</span>
          <h3>{weatherData.condition}</h3>
        </div>
      </div>

      <p className="weather-demo-note">
        Demo weather values – not live sensor readings.
      </p>
    </div>
  );
}

export default WeatherMonitoring;