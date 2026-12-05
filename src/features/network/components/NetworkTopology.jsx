
import {
  Sprout,
  RadioTower,
  Monitor,
  ArrowRight,
  Activity,
  Wifi,
} from "lucide-react";

function NetworkTopology({ devices = [] }) {
  const deviceConfig = {
    NODE_A: {
      name: "Field Node",
      role: "DATA ORIGIN",
      description: "Agricultural sensor unit",
      icon: Sprout,
      color: "#00E6A0",
    },
    NODE_B: {
      name: "Relay Node",
      role: "SIGNAL RELAY",
      description: "Message forwarding unit",
      icon: RadioTower,
      color: "#00D9F5",
    },
    NODE_C: {
      name: "Gateway Node",
      role: "NETWORK GATEWAY",
      description: "Central monitoring unit",
      icon: Monitor,
      color: "#438CFF",
    },
  };

  const validDevices = devices.filter(
    (device) => deviceConfig[device.node_id]
  );

  return (
    <div className="network-section topology-panel">

      <div className="topology-heading">
        <div>
          <span className="section-eyebrow">
            NETWORK INFRASTRUCTURE
          </span>

          <h2>Network Topology</h2>

          <p>
            Visualizing the AgriMesh communication pathway
          </p>
        </div>

        <div className="topology-status">
          <Activity size={16} />
          <span>NETWORK MONITOR</span>
        </div>
      </div>

      <div className="topology-summary">
        <div>
          <span className="summary-label">TOTAL NODES</span>
          <strong>{validDevices.length.toString().padStart(2, "0")}</strong>
        </div>

        <div>
          <span className="summary-label">ACTIVE NODES</span>
          <strong>
            {validDevices.filter(
              (device) => device.status === "ONLINE"
            ).length.toString().padStart(2, "0")}
          </strong>
        </div>

        <div>
          <span className="summary-label">NETWORK MODE</span>
          <strong className="mode-text">PEER TO PEER</strong>
        </div>
      </div>

      <div className="topology-visual">

        <div className="topology-grid"></div>

        <div className="topology-nodes">

          {validDevices.map((device, index) => {
            const config = deviceConfig[device.node_id];
            const DeviceIcon = config.icon;

            return (
              <div className="topology-group" key={device.node_id}>

                <div
                  className={`topology-card ${
                    device.status === "ONLINE"
                      ? "node-active"
                      : "node-inactive"
                  }`}
                  style={{ "--node-color": config.color }}
                >

                  <div className="topology-card-top">
                    <span className="node-number">
                      NODE 0{index + 1}
                    </span>

                    <span
                      className={`node-indicator ${
                        device.status.toLowerCase()
                      }`}
                    />
                  </div>

                  <div className="topology-icon">
                    <DeviceIcon size={34} />
                  </div>

                  <span className="node-role">
                    {config.role}
                  </span>

                  <h3>{device.node_id}</h3>

                  <p className="topology-device-name">
                    {config.name}
                  </p>

                  <p className="topology-description">
                    {config.description}
                  </p>

                  <div className={`node-status ${
                    device.status.toLowerCase()
                  }`}>
                    <span></span>
                    {device.status}
                  </div>

                </div>

                {index !== validDevices.length - 1 && (
                  <div className="topology-connection">

                    <div className="connection-line">
                      <div className="connection-pulse"></div>
                    </div>

                    <div className="connection-icon">
                      <ArrowRight size={21} />
                    </div>

                    <span>DATA LINK</span>

                  </div>
                )}

              </div>
            );
          })}

        </div>

        <div className="topology-footer">
          <div>
            <Wifi size={15} />
            <span>COMMUNICATION PATHWAY</span>
          </div>

          <span>FIELD → RELAY → GATEWAY</span>
        </div>

      </div>
    </div>
  );
}

export default NetworkTopology;
