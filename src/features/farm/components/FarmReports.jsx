function FarmReports() {
  const reportData = [
    { label: "Average Soil Moisture", value: "45%" },
    { label: "Irrigation Status", value: "OFF" },
    { label: "Total Farm Zones", value: "3" },
    { label: "Zones Requiring Attention", value: "1" },
  ];

  const downloadReport = () => {
    const reportText = [
      "AGRIMESH - FARM REPORT",
      "----------------------",
      ...reportData.map((item) => `${item.label}: ${item.value}`),
      "",
      "Note: This report contains demonstration data.",
    ].join("\n");

    const file = new Blob([reportText], {
      type: "text/plain",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "AgriMesh-Farm-Report.txt";
    link.click();

    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="farm-reports-card">
      <h2>Farm Reports</h2>
      <p className="reports-subtitle">
        Summary of farm monitoring data
      </p>

      <div className="reports-grid">
        {reportData.map((item) => (
          <div className="report-item" key={item.label}>
            <span>{item.label}</span>
            <h3>{item.value}</h3>
          </div>
        ))}
      </div>

      <button className="download-report-button" onClick={downloadReport}>
        Download Farm Report
      </button>

      <p className="reports-demo-note">
        Demonstration summary – values are not live readings.
      </p>
    </div>
  );
}

export default FarmReports;