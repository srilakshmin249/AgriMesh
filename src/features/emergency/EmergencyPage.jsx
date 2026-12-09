
import {
  Siren,
  Bell,
  ShieldAlert,
  Clock,
  MessageSquare,
  CheckCircle,
  Radio
} from "lucide-react";

import { emergencyMessages } from "./emergencyData";
import { emergencySensorData } from "./emergencySensorData";
import "./emergency.css";

function EmergencyPage() {
  const activeAlerts = emergencyMessages.filter(
    (item) => item.status === "ACTIVE"
  );

  const resolvedAlerts = emergencyMessages.filter(
    (item) => item.status === "RESOLVED"
  );

  const latestMessage = emergencyMessages[emergencyMessages.length - 1];

  const emergencyStatus =
    activeAlerts.length > 0 ? "ACTIVE" : "STANDBY";

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div className="emergency-page">

      {/* Page Heading */}
      <div className="emergency-heading">
        <div>
          <h1>Emergency Communication</h1>
          <p>Monitor SOS alerts and emergency messages</p>
        </div>
      </div>

      {/* Emergency Mode Status */}
      <section className="emergency-section">
        <h2>Emergency Mode Status</h2>

        <div className="emergency-status-card">
          <ShieldAlert size={28} />

          <div>
            <h3>{emergencyStatus}</h3>
            <p>Based on simulated emergency alerts</p>
          </div>
        </div>
      </section>

      {/* Emergency Notification Interface */}
      <section className="emergency-section">
        <h2>Emergency Notifications</h2>

        <div className="notification-card">
          <Bell size={24} />

          <div>
            <h3>Latest Emergency Message</h3>

            {latestMessage ? (
              <>
                <p>{latestMessage.message}</p>
                <span>
                  {latestMessage.node_id} ·{" "}
                  {formatTimestamp(latestMessage.timestamp)}
                </span>
              </>
            ) : (
              <p>No emergency messages available.</p>
            )}
          </div>
        </div>
      </section>

      {/* SOS Alert Display */}
      <section className="emergency-section">
        <h2>SOS Alerts</h2>

        <div className="sos-alert-list">
          {activeAlerts.length > 0 ? (
            activeAlerts.map((alert, index) => (
              <div className="sos-alert-card" key={`${alert.node_id}-${index}`}>

                <div className="sos-alert-icon">
                  <Siren size={26} />
                </div>

                <div className="sos-alert-details">
                  <h3>{alert.node_id}</h3>
                  <p>{alert.message}</p>

                  <span>
                    <Clock size={14} />
                    {formatTimestamp(alert.timestamp)}
                  </span>
                </div>

                <div className="alert-indicators">
                  <span className={`priority-badge priority-${alert.priority.toLowerCase()}`}>
                    {alert.priority}
                  </span>

                  <span className="alert-active">
                    {alert.status}
                  </span>
                </div>

              </div>
            ))
          ) : (
            <p>No active SOS alerts.</p>
          )}
        </div>
      </section>

      {/* Alert Priority Indicators */}
      <section className="emergency-section">
        <h2>Alert Priority Indicators</h2>

        <div className="priority-indicators">
          <span className="priority-badge priority-high">HIGH</span>
          <span className="priority-badge priority-medium">MEDIUM</span>
          <span className="priority-badge priority-low">LOW</span>
        </div>
      </section>

      {/* Alert Status */}
      <section className="emergency-section">
        <h2>Alert Status</h2>

        <div className="alert-status-list">
          <div>
            <Radio size={20} />
            <span>Active Alerts</span>
            <strong>{activeAlerts.length}</strong>
          </div>

          <div>
            <CheckCircle size={20} />
            <span>Resolved Alerts</span>
            <strong>{resolvedAlerts.length}</strong>
          </div>
        </div>
      </section>
      
      {/* Water Tank Detection */}
      <section className="emergency-section">
        <h2>Water Tank Monitoring</h2>

        <div className={`notification-card ${
  emergencySensorData.waterTank.status === "FULL" ? "sensor-alert" : ""
}`}>
          <Radio size={24} />

          <div>
            <h3>Ultrasonic Sensor</h3>

            {emergencySensorData.waterTank.status === "FULL" ? (
              <p>WATER TANK FULL - Please stop filling the tank.</p>
            ) : (
              <p>Water tank is not full.</p>
            )}
          </div>
        </div>
      </section>

      {/* Flame Detection */}
      <section className="emergency-section">
        <h2>Flame Detection</h2>

        <div className={`notification-card ${
  emergencySensorData.flameDetection.status === "FLAME_DETECTED" ? "sensor-alert" : ""
}`}>
          <ShieldAlert size={24} />

          <div>
            <h3>Flame Sensor</h3>

            {emergencySensorData.flameDetection.status === "FLAME_DETECTED" ? (
              <p>WARNING: Possible flame detected. Check the area safely.</p>
            ) : (
              <p>No flame detected.</p>
            )}
          </div>
        </div>
      </section>

      {/* Emergency Message History */}
      <section className="emergency-section">
        <h2>
          <MessageSquare size={21} />
          Emergency Message History
        </h2>

        <div className="message-history">

          {emergencyMessages.map((item, index) => (
            <div className="message-history-item" key={`${item.node_id}-${index}`}>

              <div className="message-history-details">
                <h3>{item.node_id}</h3>
                <p>{item.message}</p>

                <span>
                  {formatTimestamp(item.timestamp)}
                </span>
              </div>

              <div className="alert-indicators">
                <span className={`priority-badge priority-${item.priority.toLowerCase()}`}>
                  {item.priority}
                </span>

                <span className={`alert-status-badge status-${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </div>

            </div>
          ))}

        </div>
      </section>

      <p className="demo-disclaimer">
        Demonstration interface – emergency data is simulated.
      </p>

    </div>
  );
}

export default EmergencyPage;
