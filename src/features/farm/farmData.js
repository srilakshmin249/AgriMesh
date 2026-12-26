// Initial simulated farm data
// Later, this will be replaced with actual ESP32 data.

export const farmData = {
  nodeId: "NODE_A",
  soilMoisture: 42,
  irrigationStatus: "OFF",
  lastUpdated: "10:00 AM",
};

export const soilMoistureHistory = [
  { time: "8 AM", moisture: 35 },
  { time: "9 AM", moisture: 38 },
  { time: "10 AM", moisture: 42 },
  { time: "11 AM", moisture: 45 },
  { time: "12 PM", moisture: 43 },
  { time: "1 PM", moisture: 48 },
];