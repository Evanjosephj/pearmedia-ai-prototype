import React from "react";

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav style={{
      background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
      padding: "0 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      height: "64px",
      boxShadow: "0 4px 20px rgba(79,70,229,0.4)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ color: "white", fontWeight: "700", fontSize: "1.3rem", letterSpacing: "0.5px" }}>
          Pear Media
        </span>
      </div>
      <div style={{ display: "flex", gap: "8px" }}>
        {["Creative Studio", "Style Lab"].map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            style={{
              padding: "8px 20px",
              borderRadius: "25px",
              border: "none",
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "0.9rem",
              transition: "all 0.2s",
              background: activeTab === i ? "white" : "rgba(255,255,255,0.15)",
              color: activeTab === i ? "#4f46e5" : "white"
            }}
          >
            {tab}
          </button>
        ))}
      </div>
    </nav>
  );
}