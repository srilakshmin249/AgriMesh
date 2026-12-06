function FarmZoneManagement() {
  const zones = [
    {
      id: "A",
      name: "Zone A",
      moisture: 42,
      irrigation: "OFF",
      health: "Moderate",
    },
    {
      id: "B",
      name: "Zone B",
      moisture: 68,
      irrigation: "ON",
      health: "Good",
    },
    {
      id: "C",
      name: "Zone C",
      moisture: 25,
      irrigation: "OFF",
      health: "Low Moisture",
    },
  ];

  return (
    <div className="farm-zone-section">
      <h2>Farm Zone Management</h2>
      <p className="zone-subtitle">
        Monitor individual farm zones
      </p>

      <div className="farm-zone-grid">
        {zones.map((zone) => (
          <div className="farm-zone-card" key={zone.id}>
            <h3>{zone.name}</h3>

            <div className="zone-detail">
              <span>Soil Moisture</span>
              <strong>{zone.moisture}%</strong>
            </div>

            <div className="zone-detail">
              <span>Irrigation</span>
              <strong>{zone.irrigation}</strong>
            </div>

            <div className="zone-detail">
              <span>Zone Health</span>
              <strong>{zone.health}</strong>
            </div>
          </div>
        ))}
      </div>

      <p className="zone-demo-note">
        Demo zone readings – not connected to individual sensors.
      </p>
    </div>
  );
}

export default FarmZoneManagement;