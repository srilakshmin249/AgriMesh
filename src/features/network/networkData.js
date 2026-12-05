
export const nodes = [
  {
    node_id: "NODE_A",
    name: "Field Node",
    role: "FIELD",
    status: "ONLINE",
    last_seen: "Just now",
  },
  {
    node_id: "NODE_B",
    name: "Relay Node",
    role: "RELAY",
    status: "ONLINE",
    last_seen: "2 min ago",
  },
  {
    node_id: "NODE_C",
    name: "Gateway Node",
    role: "GATEWAY",
    status: "ONLINE",
    last_seen: "Just now",
  },
];


  
export const activityLogs = [
  {
    id: 1,
    message_id: "MSG001",
    type: "FARM_DATA",
    sender: "NODE_A",
    receiver: "NODE_B",
    status: "SUCCESS",
    priority: "NORMAL",
    time: "10:30 AM",
  },
  {
    id: 2,
    message_id: "MSG001",
    type: "DATA_FORWARD",
    sender: "NODE_B",
    receiver: "NODE_C",
    status: "SUCCESS",
    priority: "NORMAL",
    time: "10:30 AM",
  },
  {
    id: 3,
    message_id: "MSG002",
    type: "SOS",
    sender: "NODE_A",
    receiver: "NODE_B",
    status: "SUCCESS",
    priority: "HIGH",
    time: "10:32 AM",
  },
  {
    id: 4,
    message_id: "MSG002",
    type: "SOS_FORWARD",
    sender: "NODE_B",
    receiver: "NODE_C",
    status: "SUCCESS",
    priority: "HIGH",
    time: "10:32 AM",
  },
  {
    id: 5,
    message_id: "MSG003",
    type: "FARM_DATA",
    sender: "NODE_A",
    receiver: "NODE_B",
    status: "FAILED",
    priority: "NORMAL",
    time: "10:35 AM",
  },
];
