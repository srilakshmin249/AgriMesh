function NodeConnectivity() {
  const node = {
    nodeId: "NODE_A",
    connectionStatus: "ONLINE",
    communication: "ESP-NOW",
    lastReceived: "10:00 AM",
  };

  return (
    <div className="node-connectivity-card">
      <h2>Sensor Node Connectivity</h2>

      <div className="node-details">
        <p>Node ID</p>
        <h3>{node.nodeId}</h3>
      </div>

      <div className="node-details">
        <p>Connection Status</p>
        <h3 className="node-online">
          ● {node.connectionStatus}
        </h3>
      </div>

      <div className="node-details">
        <p>Communication Protocol</p>
        <h3>{node.communication}</h3>
      </div>

      <div className="node-details">
        <p>Last Data Received</p>
        <h3>{node.lastReceived}</h3>
      </div>

      <p className="node-demo-note">
        Demo status – actual ESP32 connectivity is not yet connected.
      </p>
    </div>
  );
}

export default NodeConnectivity;