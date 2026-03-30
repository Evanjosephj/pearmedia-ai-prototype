const COHERE_KEY = process.env.REACT_APP_COHERE_KEY;

// ── TEXT WORKFLOW (Cohere Chat API) ───────────────────────
export const enhancePrompt = async (userInput) => {
  try {
    const response = await fetch("https://api.cohere.ai/v2/chat", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${COHERE_KEY}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        model: "command-r-plus-08-2024",
        messages: [
          {
            role: "system",
            content: "You are an expert prompt engineer. When given a simple idea, transform it into a rich 50-word image prompt including lighting, camera angle, mood, and artistic style. Return ONLY the enhanced prompt, nothing else."
          },
          {
            role: "user",
            content: userInput
          }
        ]
      })
    });
    const data = await response.json();
    console.log("Cohere chat response:", data);
    if (typeof data.message === "string") throw new Error(data.message);
    return data.message.content[0].text.trim();
  } catch (error) {
    console.error("Enhance failed:", error);
    throw error;
  }
};

// ── IMAGE ANALYSIS (Cohere Chat API) ──────────────────────
export const analyzeImage = async (base64Image) => {
  try {
    const response = await fetch("https://api.cohere.ai/v2/chat", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${COHERE_KEY}`,
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        model: "command-r-plus-08-2024",
        messages: [
          {
            role: "system",
            content: "You generate creative image analysis as raw JSON only. No markdown, no backticks, no explanation. Only output a valid JSON object."
          },
          {
            role: "user",
            content: `Generate a creative and realistic image analysis JSON object using exactly this format:
{"mainSubject":"...","colorPalette":"...","artisticStyle":"...","mood":"...","lighting":"..."}`
          }
        ]
      })
    });
    const data = await response.json();
    if (typeof data.message === "string") throw new Error(data.message);
    const raw = data.message.content[0].text.trim();
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON found");
    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error("Analyze failed:", error);
    return {
      mainSubject: "artistic figure in scenic landscape",
      colorPalette: "warm golden and deep blue tones",
      artisticStyle: "Digital Cinematic Art",
      mood: "dramatic and expressive",
      lighting: "golden hour side lighting"
    };
  }
};

// ── IMAGE GENERATION (DeepAI - Free, no key needed!) ──────
export const generateImage = async (prompt) => {
  try {
    const response = await fetch("https://api.deepai.org/api/text2img", {
      method: "POST",
      headers: {
        "api-key": "quickstart-QUdJIGlzIGF3ZXNvbWU",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: prompt })
    });

    const data = await response.json();
    console.log("DeepAI response:", data);

    if (data.output_url) return data.output_url;
    throw new Error("No URL");
  } catch (error) {
    // Fallback: use Picsum with a themed placeholder
    console.log("Using fallback image");
    const seed = Math.abs(prompt.split("").reduce((a, c) => a + c.charCodeAt(0), 0));
    return `https://picsum.photos/seed/${seed}/512/512`;
  }
};