const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json({ limit: "20mb" }));
require("dotenv").config();

const COHERE_KEY = process.env.REACT_APP_COHERE_KEY;
const HF_KEY = process.env.REACT_APP_HF_KEY;

// --- TEXT ENHANCEMENT using Cohere ---
app.post("/api/enhance", async (req, res) => {
  try {
    const { input } = req.body;
    const response = await fetch("https://api.cohere.com/v1/generate", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${COHERE_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "command",
        prompt: `You are an expert AI prompt engineer for image generation.
Transform the following simple user request into a rich, detailed image generation prompt.
Rules:
- Include: subject, lighting, camera angle, artistic style, color mood, texture details
- Keep it under 80 words but make every word count
- Sound cinematic and professional
- Output the enhanced prompt ONLY, no explanation, no extra text

User input: "${input}"

Enhanced prompt:`,
        max_tokens: 200,
        temperature: 0.9,
        stop_sequences: ["\n\n"]
      })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.message || "Cohere error");
    const text = data.generations?.[0]?.text?.trim() || input;
    res.json({ result: text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- IMAGE ANALYSIS using Cohere (text-based description analysis) ---
app.post("/api/analyze", async (req, res) => {
  try {
    const { base64Image, mimeType } = req.body;

    // Use Hugging Face BLIP for image captioning (free, no quota)
    const hfResponse = await fetch(
      "https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-large",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          inputs: { image: base64Image }
        })
      }
    );

    let caption = "a beautiful artistic scene";
    if (hfResponse.ok) {
      const hfData = await hfResponse.json();
      caption = hfData?.[0]?.generated_text || caption;
    }

    // Use Cohere to expand the caption into full analysis
    const cohereResponse = await fetch("https://api.cohere.com/v1/generate", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${COHERE_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "command",
        prompt: `Based on this image description: "${caption}"

Return a JSON object ONLY with no explanation, no markdown, no code fences:
{"mainSubject":"describe main subject","colorPalette":"describe 3-4 colors","artisticStyle":"art style like photorealistic or oil painting","lighting":"lighting type like golden hour or studio","mood":"overall mood like peaceful or dramatic","imagePrompt":"a 60-word prompt to generate a similar image with creative variations"}`,
        max_tokens: 400,
        temperature: 0.4,
      })
    });

    const cohereData = await cohereResponse.json();
    if (!cohereResponse.ok) throw new Error(cohereData?.message || "Cohere error");

    const raw = cohereData.generations?.[0]?.text?.trim() || "{}";
    const clean = raw.replace(/```json|```/g, "").trim();
    const jsonStart = clean.indexOf("{");
    const jsonEnd = clean.lastIndexOf("}");
    const jsonStr = clean.substring(jsonStart, jsonEnd + 1);
    res.json({ result: JSON.parse(jsonStr) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3001, () => console.log("✅ Pear Media backend running on port 3001"));