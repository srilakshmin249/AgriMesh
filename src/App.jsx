
import { useState } from "react";
import { Sprout, Network, Siren } from "lucide-react";

import FarmPage from "./features/farm/FarmPage";
import NetworkPage from "./features/network/NetworkPage";
import EmergencyPage from "./features/emergency/EmergencyPage";

import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("farm");

  const navigation = [
    {
      id: "farm",
      label: "Farm Management",
      icon: Sprout,
    },
    {
      id: "network",
      label: "Network",
      icon: Network,
    },
    {
      id: "emergency",
      label: "Emergency",
      icon: Siren,
    },
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-brand">
          <h1>AgriMesh</h1>
          <p>Offline Agricultural & Emergency Communication</p>
        </div>

        <nav className="app-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={
                  activePage === item.id
                    ? "nav-button active"
                    : "nav-button"
                }
                onClick={() => setActivePage(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="app-main">
        {activePage === "farm" && <FarmPage />}
        {activePage === "network" && <NetworkPage />}
        {activePage === "emergency" && <EmergencyPage />}
      </main>
    </div>
  );
}

export default App;
