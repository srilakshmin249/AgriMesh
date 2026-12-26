function FarmActivityLog() {
  const activities = [
    {
      id: 1,
      title: "Irrigation turned OFF",
      description: "Farm irrigation status changed.",
      time: "10:00 AM",
      type: "irrigation",
    },
    {
      id: 2,
      title: "Soil moisture updated",
      description: "Current soil moisture recorded at 42%.",
      time: "9:45 AM",
      type: "sensor",
    },
    {
      id: 3,
      title: "Sensor node online",
      description: "NODE_A connection status: ONLINE.",
      time: "9:30 AM",
      type: "node",
    },
    {
      id: 4,
      title: "Soil moisture alert",
      description: "Moderate soil moisture detected.",
      time: "9:15 AM",
      type: "alert",
    },
  ];

  return (
    <div className="activity-log-card">
      <h2>Farm Activity Log</h2>
      <p className="activity-subtitle">
        Recent farm monitoring activities
      </p>

      <div className="activity-list">
        {activities.map((activity) => (
          <div className="activity-item" key={activity.id}>
            <div className={`activity-dot ${activity.type}`} />

            <div className="activity-content">
              <h3>{activity.title}</h3>
              <p>{activity.description}</p>
              <span>{activity.time}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="activity-demo-note">
        Sample activity records – not live system logs.
      </p>
    </div>
  );
}

export default FarmActivityLog;