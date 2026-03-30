import React from "react";

export default function ImageCard({ imageUrl, title, prompt }) {
  return (
    <div style={{
      borderRadius: "16px", overflow: "hidden", background: "white",
      boxShadow: "0 8px 32px rgba(0,0,0,0.12)"
    }}>
      <iframe
        src={imageUrl}
        title={title}
        style={{ width: "100%", height: "320px", border: "none", display: "block" }}
      />
      <div style={{ padding: "16px" }}>
        <p style={{ fontWeight: "700", color: "#1e1b4b", marginBottom: "6px" }}>{title}</p>
        {prompt && (
          <p style={{ fontSize: "0.8rem", color: "#6b7280", lineHeight: "1.5" }}>
            {prompt.slice(0, 120)}{prompt.length > 120 ? "..." : ""}
          </p>
        )}
        
        <a  href={imageUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-block", marginTop: "10px", padding: "6px 16px",
            background: "#4f46e5", color: "white", borderRadius: "20px",
            fontSize: "0.8rem", textDecoration: "none", fontWeight: "600",
            marginRight: "8px"
          }}
        >
          View Full Image
        </a>
        
        <a  href={imageUrl}
          download="pear-media-image.jpg"
          style={{
            display: "inline-block", marginTop: "10px", padding: "6px 16px",
            background: "#7c3aed", color: "white", borderRadius: "20px",
            fontSize: "0.8rem", textDecoration: "none", fontWeight: "600"
          }}
        >
          Download
        </a>
      </div>
    </div>
  );
}