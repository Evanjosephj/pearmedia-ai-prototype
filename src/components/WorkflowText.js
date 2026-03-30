import React, { useState } from "react";
import { enhancePrompt, generateImage } from "../utils/apiHelpers";
import ImageCard from "./ImageCard";

export default function WorkflowText() {
  const [userPrompt, setUserPrompt] = useState("");
  const [enhancedPrompt, setEnhancedPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);

  const handleEnhance = async () => {
    if (!userPrompt.trim()) return;
    setLoading(true);
    setStatus("Analyzing and enhancing your prompt...");
    try {
      const enhanced = await enhancePrompt(userPrompt);
      setEnhancedPrompt(enhanced);
      setStep(1);
      setStatus("Prompt enhanced. Review and approve below.");
    } catch (e) {
      setStatus("Enhancement failed: " + e.message);
    }
    setLoading(false);
  };

  const handleGenerate = async () => {
    setLoading(true);
    setStatus("Generating image... please wait up to 60 seconds...");
    try {
      const url = await generateImage(enhancedPrompt);
      setImageUrl(url);
      setStep(2);
      setStatus("Image generated successfully.");
    } catch (e) {
      setStatus("Image generation failed: " + e.message);
    }
    setLoading(false);
  };

  const reset = () => {
    setStep(0); setUserPrompt(""); setEnhancedPrompt("");
    setImageUrl(""); setStatus("");
  };

  const card = {
    background: "white", borderRadius: "16px", padding: "28px",
    boxShadow: "0 4px 24px rgba(0,0,0,0.08)", marginBottom: "20px"
  };

  const btn = (color) => ({
    marginTop: "14px", padding: "12px 28px", background: color,
    color: "white", border: "none", borderRadius: "10px",
    fontWeight: "700", fontSize: "1rem", cursor: "pointer"
  });

  return (
    <div style={{ maxWidth: "720px", margin: "0 auto", padding: "32px 16px" }}>
      <h2 style={{ color: "#1e1b4b", marginBottom: "8px", fontSize: "1.6rem" }}>
        Creative Studio
      </h2>
      <p style={{ color: "#6b7280", marginBottom: "28px" }}>
        Type a simple idea — AI enhances it — You approve — Image generated
      </p>

      <div style={card}>
        <label style={{ fontWeight: "700", color: "#374151", display: "block", marginBottom: "10px" }}>
          Step 1 — Your Idea
        </label>
        <textarea
          value={userPrompt}
          onChange={e => setUserPrompt(e.target.value)}
          placeholder="e.g. a cat in a forest at night"
          rows={3}
          style={{
            width: "100%", padding: "12px", borderRadius: "10px",
            border: "2px solid #e5e7eb", fontSize: "1rem",
            outline: "none", resize: "vertical", boxSizing: "border-box",
            fontFamily: "inherit"
          }}
        />
        <button
          onClick={handleEnhance}
          disabled={loading || !userPrompt.trim()}
          style={{ ...btn("#4f46e5"), opacity: loading || !userPrompt.trim() ? 0.6 : 1 }}
        >
          {loading && step === 0 ? "Enhancing..." : "Enhance Prompt"}
        </button>
      </div>

      {step >= 1 && (
        <div style={card}>
          <label style={{ fontWeight: "700", color: "#374151", display: "block", marginBottom: "10px" }}>
            Step 2 — Review & Edit Enhanced Prompt
          </label>
          <textarea
            value={enhancedPrompt}
            onChange={e => setEnhancedPrompt(e.target.value)}
            rows={5}
            style={{
              width: "100%", padding: "12px", borderRadius: "10px",
              border: "2px solid #a5b4fc", fontSize: "0.95rem",
              outline: "none", resize: "vertical", boxSizing: "border-box",
              background: "#faf5ff", fontFamily: "inherit", lineHeight: "1.6"
            }}
          />
          <button
            onClick={handleGenerate}
            disabled={loading}
            style={{ ...btn("#7c3aed"), opacity: loading ? 0.6 : 1 }}
          >
            {loading && step === 1 ? "Generating... please wait..." : "Generate Image"}
          </button>
        </div>
      )}

      {status && (
        <div style={{
          padding: "12px 18px", borderRadius: "10px", marginBottom: "20px",
          background: status.includes("failed") ? "#fef2f2" : "#f0fdf4",
          color: status.includes("failed") ? "#b91c1c" : "#166534",
          fontWeight: "600", fontSize: "0.95rem"
        }}>
          {status}
        </div>
      )}

      {imageUrl && (
        <div>
          <ImageCard imageUrl={imageUrl} title="Generated Image" prompt={enhancedPrompt} />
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