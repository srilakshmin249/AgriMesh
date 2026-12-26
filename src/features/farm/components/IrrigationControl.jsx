import { useState } from "react";

function IrrigationControl() {
  const [isIrrigationOn, setIsIrrigationOn] = useState(false);

  const toggleIrrigation = () => {
    setIsIrrigationOn((previous) => !previous);
  };

  return (
    <div className="irrigation-card">
      <h2>Irrigation Control</h2>
      <p className="irrigation-description">
        Monitor your farm irrigation status
      </p>

      <div className="irrigation-status">
        <span
          className={`irrigation-indicator ${
            isIrrigationOn ? "status-on" : "status-off"
          }`}
        />
        <h3>{isIrrigationOn ? "IRRIGATION ON" : "IRRIGATION OFF"}</h3>
      </div>

      <button
        className={`irrigation-button ${
          isIrrigationOn ? "button-stop" : "button-start"
        }`}
        onClick={toggleIrrigation}
      >
        {isIrrigationOn ? "Turn OFF" : "Turn ON"}
      </button>

      <p className="irrigation-note">
        Demo control only – not connected to a physical pump.
      </p>
    </div>
  );
}

export default IrrigationControl;