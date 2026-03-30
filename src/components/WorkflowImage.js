import React, { useState, useRef } from "react";
import { analyzeImage, generateImage } from "../utils/apiHelpers";
import ImageCard from "./ImageCard";

export default function WorkflowImage() {
  const [preview, setPreview] = useState("");
  const [base64, setBase64] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const fileRef = useRef();

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target.result;
      setPreview(result);
      setBase64(result.split(",")[1]);
      setStep(1);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    setLoading(true);
    setStatus("Analyzing image...");
    try {
      const result = await analyzeImage(base64);
      setAnalysis(result);
      setStep(2);
      setStatus("Analysis complete.");
    } catch (e) {
      setStatus("Analysis failed: " + e.message);
    }
    setLoading(false);
  };

  const handleVariation = async () => {
    setLoading(true);
    setStatus("Generating variation... please wait up to 60 seconds...");
    const prompt = `${analysis.artisticStyle} style artwork featuring ${analysis.mainSubject}, with ${analysis.colorPalette} color palette, ${analysis.mood} mood, ${analysis.lighting} lighting, ultra detailed, 4k`;
    try {
      const url = await generateImage(prompt);
      setImageUrl(url);
      setStep(3);
      setStatus("Variation generated successfully.");
    } catch (e) {
      setStatus("Generation failed: " + e.message);
    }
    setLoading(false);
  };

  const reset = () => {
    setStep(0); setPreview(""); setBase64(""); setAnalysis(null);
    setImageUrl(""); setStatus("");
  };

  const card = {
    background: "white", borderRadius: "16px", padding: "28px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)", marginBottom: "20px"
  };

  const btn = (color) => ({
    marginTop: "16px", padding: "12px 28px", background: color,
    color: "white", border: "none", borderRadius: "10px",
    fontWeight: "700", fontSize: "1rem", cursor: "pointer"
  });

  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 16px" }}>
      <h2 style={{ color: "#1e1b4b", marginBottom: "8px", fontSize: "1.6rem" }}>
        Style Lab
      </h2>
      <p style={{ color: "#6b7280", marginBottom: "28px" }}>
        Upload an image — AI analyzes the style — Generates a variation
      </p>

      <div style={card}>
        <label style={{ fontWeight: "700", color: "#374151", display: "block", marginBottom: "14px" }}>
          Step 1 — Upload Image
        </label>
        <div
          onClick={() => fileRef.current.click()}
          onDragOver={e => e.preventDefault()}
          onDrop={e => { e.preventDefault(); handleFile(e.dataTransfer.files[0]); }}
          style={{
            border: "2px dashed #a5b4fc", borderRadius: "12px", padding: "40px",
            textAlign: "center", cursor: "pointer", background: "#faf5ff"
          }}
        >
          {preview ? (
            <img src={preview} alt="preview" style={{ maxHeight: "200px", borderRadius: "8px" }} />
          ) : (
            <p style={{ color: "#6b7280" }}>Click or drag and drop an image here</p>
          )}
        </div>
        <input
          ref={fileRef} type="file" accept="image/*" style={{ display: "none" }}
          onChange={e => handleFile(e.target.files[0])}
        />
        {step >= 1 && (
          <button
            onClick={handleAnalyze}
            disabled={loading}
            style={{ ...btn("#4f46e5"), opacity: loading ? 0.6 : 1 }}
          >
            {loading && step === 1 ? "Analyzing..." : "Analyze Image"}
          </button>
        )}
      </div>

      {analysis && (
        <div style={card}>
          <label style={{ fontWeight: "700", color: "#374151", display: "block", marginBottom: "14px" }}>
            Step 2 — Analysis Results
          </label>
          {Object.entries(analysis).map(([key, val]) => (
            <div key={key} style={{
              display: "flex", gap: "12px", padding: "10px 0",
              borderBottom: "1px solid #f3f4f6"
            }}>
              <span style={{ fontWeight: "600", color: "#4f46e5", minWidth: "130px", textTransform: "capitalize" }}>
                {key.replace(/([A-Z])/g, " $1")}
              </span>
              <span style={{ color: "#374151" }}>{val}</span>
            </div>
          ))}
          <button
            onClick={handleVariation}
            disabled={loading}
            style={{ ...btn("#7c3aed"), opacity: loading ? 0.6 : 1 }}
          >
            {loading && step === 2 ? "Generating... please wait..." : "Generate Variation"}
          </button>
        </div>
      )}

      {status && (
        <div style={{
          padding: "12px 18px", borderRadius: "10px", marginBottom: "20px",
          background: status.includes("failed") ? "#fef2f2" : "#f0fdf4",
          color: status.includes("failed") ? "#b91c1c" : "#166534",
          fontWeight: "600"
        }}>
          {status}
        </div>
      )}

      {imageUrl && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <p style={{ fontWeight: "700", color: "#374151", marginBottom: "8px" }}>Original</p>
              <img src={preview} alt="original" style={{ width: "100%", borderRadius: "12px" }} />
            </div>
            <ImageCard imageUrl={imageUrl} title="AI Variation" />
          </div>
          <button onClick={reset} style={{
            marginTop: "14px", padding: "10px 24px", background: "#f3f4f6",
            border: "none", borderRadius: "10px", cursor: "pointer",
            fontWeight: "600", color: "#374151"
          }}>
            Start Over
          </button>
        </div>
      )}
    </div>
  );
}