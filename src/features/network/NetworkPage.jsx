import useFarmData from "../farm/useFarmData";
import React from "react";
import NetworkTopology from "./components/NetworkTopology";
import { nodes } from "./networkData";
import "./network.css";

function NetworkPage() {
  const {
  farmData: liveData,
  loading,
  error
} = useFarmData("/api/sensors", 5000);
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("ALL");
  const [selectedNode, setSelectedNode] = React.useState(null);
  const hardwareConnected = liveData?.hardware_connected === true;

const deviceList = nodes.map((node) => ({
  ...node,
  status:
  node.node_id === "NODE_C"
    ? hardwareConnected
      ? "ONLINE"
      : "OFFLINE"
    : hardwareConnected
    ? "REGISTERED"
    : "UNKNOWN",
}));
const registeredNodes = deviceList.filter(
  (node) => node.status === "REGISTERED"
).length;
  // Search and filter devices
  const filteredNodes = deviceList.filter((node) => {
    const matchesSearch =
      node.node_id.toLowerCase().includes(search.toLowerCase()) ||
      node.name.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "ALL" || node.status === filter;

    return matchesSearch && matchesFilter;
  });

  const onlineCount = deviceList.filter(
  (node) => node.status === "ONLINE"
).length;

const offlineCount = deviceList.filter(
  (node) => node.status === "OFFLINE"
).length;
const unknownCount = deviceList.filter(
  (node) => node.status === "UNKNOWN"
).length;
const activityLogs = [];

if (liveData?.hardware_connected === true && liveData?.node1) {
  activityLogs.push({
    id: "farm",
    message_id: "LIVE-NODE-A",
    type: "FARM_DATA",
    sender: "NODE_A",
    receiver: "NODE_C",
    time: "Latest report",
    priority: "NORMAL",
    status: "RECEIVED",
  });
}

if (liveData?.hardware_connected === true && liveData?.node2) {
  activityLogs.push({
    id: "hazard",
    message_id: "LIVE-NODE-B",
    type: "HAZARD_DATA",
    sender: "NODE_B",
    receiver: "NODE_C",
    time: "Latest report",
    priority: "NORMAL",
    status: "RECEIVED",
  });
}


  return (
    <div className="network-page">

      {/* Page Header */}
      <div className="network-header">
        <div>
          <h1>Network & Device Management</h1>
          <p>
            Monitor your AgriMesh network and connected devices.
          </p>
        </div>

       <span className="network-live">
  ● {liveData?.hardware_connected === true
    ? "GATEWAY CONNECTED"
    : "GATEWAY DISCONNECTED"}
</span>
      </div>

      {/* Network Statistics */}
      <div className="network-stats">

        <div className="stat-card">
          <h3>Total Nodes</h3>
          <h2>{deviceList.length}</h2>
          <p>Registered devices</p>
        </div>
        <div className="stat-card">
  <h3>Unverified Nodes</h3>
  <h2>{unknownCount}</h2>
  <p>Connection not independently verified</p>
</div>

        <div className="stat-card">
          <h3>Online Nodes</h3>
          <h2>{onlineCount}</h2>
          <p>Currently connected</p>
        </div>

        <div className="stat-card">
          <h3>Offline Nodes</h3>
          <h2>{offlineCount}</h2>
          <p>Disconnected devices</p>
        </div>

        <div className="stat-card">
          <h3>Latest Reports</h3>
          <h2>{activityLogs.length}</h2>
          <p>Latest farm and hazard reports</p>
        </div>

      </div>

      {/* Network Topology */}
      <NetworkTopology devices={deviceList} />

      {/* Device Management */}
      <div className="network-section">
        <h2>Connected Devices</h2>

        <div className="device-controls">
          <input
            type="text"
            placeholder="Search devices..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="ALL">All Devices</option>
            <option value="ONLINE">Online</option>
            <option value="OFFLINE">Offline</option>
          </select>
        </div>

        <div className="device-list">
          {filteredNodes.length > 0 ? (
            filteredNodes.map((node) => (
              <div
  className="device-card"
  key={node.node_id}
  onClick={() => setSelectedNode(node)}
  style={{ cursor: "pointer" }}
>
                <div>
                  <h3>{node.name}</h3>
                  <p>
                    {node.node_id} · {node.role}
                  </p>
                </div>

                <span
                  className={`device-status ${node.status.toLowerCase()}`}
                >
                  ● {node.status}
                </span>
              </div>
            ))
          ) : (
            <p className="empty-message">
              No devices found.
            </p>
          )}
        </div>
      </div>

{/* Device Details Popup */}
{selectedNode && (
  <div className="device-modal-overlay">
    <div className="device-modal">

      <button
        className="modal-close"
        onClick={() => setSelectedNode(null)}
      >
        ×
      </button>

      <h2>Device Details</h2>

      <div className="modal-device-icon">
        {selectedNode.role === "FIELD"
          ? "🌱"
          : selectedNode.role === "RELAY"
          ? "📡"
          : "🖥️"}
      </div>

      <h3>{selectedNode.name}</h3>
      <p className="modal-node-id">{selectedNode.node_id}</p>

      <div className="modal-details">
        <div>
          <span>Device Role</span>
          <strong>{selectedNode.role}</strong>
        </div>

        <div>
          <span>Connection Status</span>
          <strong>{selectedNode.status}</strong>
        </div>

        <div>
          <span>Last Seen</span>
          <strong>{selectedNode.last_seen}</strong>
        </div>
      </div>

      

<button
  className="modal-close-action"
  onClick={() => setSelectedNode(null)}
>
  Close
</button>

    </div>
  </div>
)}


     
{/* Communication Activity */}
<div className="network-section">
  <div className="activity-heading">
    <div>
      <h2>Communication Activity</h2>
      <p className="activity-subtitle">
        Monitor message transmissions across the network
      </p>
    </div>

    <span className="activity-live">
      ● NETWORK LOG
    </span>
  </div>

  <div className="activity-list">
    {activityLogs.map((log) => (
      <div className="activity-card" key={log.id}>

        <div className="activity-main">
          <div className={`activity-type ${log.type.toLowerCase()}`}>
            {log.type === "SOS" || log.type === "SOS_FORWARD"
              ? "SOS"
              : log.type === "DATA_FORWARD"
              ? "FORWARD"
              : "FARM"}
          </div>

          <div>
            <h3>{log.type.replace("_", " ")}</h3>

            <p>
              {log.sender} → {log.receiver}
            </p>

            <span className="message-id">
              {log.message_id}
            </span>
          </div>
        </div>

        <div className="activity-info">
          <span className="activity-time">{log.time}</span>

          <span className={`priority-tag ${log.priority.toLowerCase()}`}>
            {log.priority}
          </span>

          <span className={`activity-status ${log.status.toLowerCase()}`}>
  ● {log.status === "RECEIVED" ? "LIVE DATA RECEIVED" : log.status}
</span>
        </div>

      </div>
    ))}
  </div>
</div>
</div>

);
}

export default NetworkPage;
