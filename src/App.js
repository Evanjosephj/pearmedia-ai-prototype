import React, { useState } from "react";
import Navbar from "./components/Navbar";
import WorkflowText from "./components/WorkflowText";
import WorkflowImage from "./components/WorkflowImage";

export default function App() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div style={{ minHeight: "100vh", background: "#f5f3ff", fontFamily: "'Segoe UI', sans-serif" }}>
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div>
        {activeTab === 0 ? <WorkflowText /> : <WorkflowImage />}
      </div>
    </div>
  );
}