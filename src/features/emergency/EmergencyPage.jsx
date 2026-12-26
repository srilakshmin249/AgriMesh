
import useFarmData from "../farm/useFarmData";

import {
  Siren,
  Bell,
  ShieldAlert,
  CheckCircle,
  Radio,
  Droplets,
  Flame,
  Thermometer,
  Sprout
} from "lucide-react";

import "./emergency.css";

function EmergencyPage() {

  const { farmData: liveData, loading, error } =
    useFarmData("/api/sensors", 5000);

  // True only when the backend confirms hardware data
  const hardwareConnected =
    liveData?.hardware_connected === true;

  const alerts = liveData?.alerts;

  const liveAlerts = hardwareConnected ? [
    {
      id: "sos",
      title: "SOS EMERGENCY",
      description: "Physical SOS button activated.",
      active: alerts?.sos === true,
      icon: Siren,
      priority: "HIGH"
    },
    {
      id: "fire",
      title: "FIRE DETECTED",
      description: "Flame sensor has detected fire.",
      active: alerts?.fire === true,
      icon: Flame,
      priority: "HIGH"
    },
    {
      id: "high_water",
      title: "WATER TANK FULL",
      description: "Water tank overflow risk detected.",
      active: alerts?.high_water === true,
      icon: Droplets,
      priority: "HIGH"
    },
    {
      id: "dry_soil",
      title: "DRY SOIL",
      description: "Soil moisture has crossed the dry-soil threshold.",
      active: alerts?.dry_soil === true,
      icon: Sprout,
      priority: "MEDIUM"
    },
    {
      id: "high_temperature",
      title: "HIGH TEMPERATURE",
      description: "Temperature has crossed the alert threshold.",
      active: alerts?.high_temperature === true,
      icon: Thermometer,
      priority: "HIGH"
    }
  ] : [];

  const activeAlerts = liveAlerts.filter(
    alert => alert.active
  );

  const emergencyStatus = !hardwareConnected
    ? "WAITING FOR HARDWARE"
    : activeAlerts.length > 0
      ? "ACTIVE"
      : "STANDBY";

  const waterDistance = liveData?.node2?.water_distance;
  const flameStatus = liveData?.node2?.flame;
  const buzzerStatus = liveData?.buzzer;

  return (
    <div className="emergency-page">

      {/* Heading */}
      <div className="emergency-heading">
        <div>
          <h1>Emergency Communication</h1>
          <p>
            Live emergency alerts and hazard monitoring
          </p>
        </div>
      </div>

      {/* Connection Status */}
      <section className="emergency-section">
        <h2>Hardware Connection</h2>

        <div className="notification-card">
          <Radio size={24} />

          <div>
            <h3>
              {hardwareConnected
                ? "Gateway Connected"
                : "Waiting for Live Hardware Data"}
            </h3>

            <p>
              {hardwareConnected
                ? "Receiving monitoring reports from the ESP32 gateway."
                : "Emergency alerts will appear here when hardware data is received."}
            </p>

            {loading && <p>Connecting to API...</p>}
            {error && <p>API error: {error}</p>}
          </div>
        </div>
      </section>

      {/* Emergency Status */}
      <section className="emergency-section">
        <h2>Emergency Mode Status</h2>

        <div className="emergency-status-card">
          <ShieldAlert size={28} />

          <div>
            <h3>{emergencyStatus}</h3>

            <p>
              {!hardwareConnected
                ? "Live hardware status is not available."
                : activeAlerts.length > 0
                  ? `${activeAlerts.length} active hardware alert(s) detected.`
                  : "No active hardware alerts detected."}
            </p>
          </div>
        </div>
      </section>

      {/* Live Alert List */}
      <section className="emergency-section">
        <h2>Live Emergency Alerts</h2>

        <div className="sos-alert-list">

          {!hardwareConnected ? (
            <p>
              No live alerts available. Waiting for ESP32 data.
            </p>
          ) : activeAlerts.length === 0 ? (
            <p>No active emergency alerts.</p>
          ) : (
            activeAlerts.map(alert => {
              const AlertIcon = alert.icon;

              return (
                <div
                  className="sos-alert-card sensor-alert"
                  key={alert.id}
                >
                  <div className="sos-alert-icon">
                    <AlertIcon size={26} />
                  </div>

                  <div className="sos-alert-details">
                    <h3>{alert.title}</h3>
                    <p>{alert.description}</p>
                    <span>
                      <Radio size={14} />
                      Live hardware alert
                    </span>
                  </div>

                  <div className="alert-indicators">
                    <span className="priority-badge priority-high">
                      {alert.priority}
                    </span>

                    <span className="alert-active">
                      ACTIVE
                    </span>
                  </div>
                </div>
              );
            })
          )}

        </div>
      </section>

      {/* Alert Summary */}
      <section className="emergency-section">
        <h2>Alert Status</h2>

        <div className="alert-status-list">

          <div>
            <Radio size={20} />
            <span>Active Hardware Alerts</span>
            <strong>
              {hardwareConnected ? activeAlerts.length : "--"}
            </strong>
          </div>

          <div>
            <CheckCircle size={20} />
            <span>Inactive Hardware Alerts</span>
            <strong>
              {hardwareConnected
                ? liveAlerts.length - activeAlerts.length
                : "--"}
            </strong>
          </div>

        </div>
      </section>

      {/* Buzzer */}
      <section className="emergency-section">
        <h2>Buzzer Status</h2>

        <div className="notification-card">
          <Bell size={24} />

          <div>
            <h3>
              {hardwareConnected
                ? buzzerStatus ?? "Status unavailable"
                : "Waiting for hardware"}
            </h3>

            <p>
              Buzzer status reported by the ESP32 gateway.
            </p>
          </div>
        </div>
      </section>

      {/* Water Level */}
      <section className="emergency-section">
        <h2>Water Tank Monitoring</h2>

        <div className={`notification-card ${
          hardwareConnected && alerts?.high_water
            ? "sensor-alert"
            : ""
        }`}>
          <Droplets size={24} />

          <div>
            <h3>Ultrasonic Sensor</h3>

            {!hardwareConnected ? (
              <p>Waiting for live water sensor data.</p>
            ) : waterDistance == null || waterDistance <= 0 ? (
              <p>Water distance unavailable.</p>
            ) : (
              <>
                <p>Water distance: {waterDistance} cm</p>

                <p>
                  {alerts?.high_water
                    ? "WARNING: Tank-full alert detected."
                    : "Tank-full alert is not active."}
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Fire Detection */}
      <section className="emergency-section">
        <h2>Flame Detection</h2>

        <div className={`notification-card ${
          hardwareConnected && alerts?.fire
            ? "sensor-alert"
            : ""
        }`}>
          <Flame size={24} />

          <div>
            <h3>Flame Sensor</h3>

            {!hardwareConnected ? (
              <p>Waiting for live flame sensor data.</p>
            ) : (
              <p>
                {alerts?.fire
                  ? "WARNING: Fire detected!"
                  : `Status: ${flameStatus ?? "Unavailable"}`}
              </p>
            )}
          </div>
        </div>
      </section>

      <p className="demo-disclaimer">
        Emergency alerts are generated from ESP32 hardware
        telemetry. No simulated emergency messages are displayed.
      </p>

    </div>
  );
}

export default EmergencyPage;
