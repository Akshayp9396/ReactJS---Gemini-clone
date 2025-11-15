

// ⚠️ Never hardcode API keys in production code
// const apiKey = "AIzaSyAKmS3wmPnEpnMnjR9ErCOZjR5hvgELaao";

// const genAI = new GoogleGenerativeAI(apiKey);

// async function main() {
//   try {
//     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//     const prompt = "Explain how AI works in a few words";

//     const result = await model.generateContent(prompt);
//     const response = await result.response;
//     console.log(response.text());
//   } catch (error) {
//     console.error("Error:", error);
//   }
// }

// main();




import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

const GeminiPractice = () => {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");

  const apiKey = "AIzaSyAKmS3wmPnEpnMnjR9ErCOZjR5hvgELaao"; // only for practice
  const genAI = new GoogleGenerativeAI(apiKey);

  const handleGenerate = async () => {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
      const result = await model.generateContent(prompt);
      const resText = result.response.text();
      setResponse(resText);
    } catch (error) {
      console.error("Error:", error);
      setResponse("Something went wrong. Check console for details.");
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Poppins" }}>
      <h2>🤖 Gemini Practice</h2>
      <textarea
        rows="4"
        cols="50"
        placeholder="Ask something..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />
      <br />
      <button onClick={handleGenerate} style={{ marginTop: "10px" }}>
        Generate
      </button>
      <div style={{ marginTop: "20px", whiteSpace: "pre-wrap" }}>
        <strong>Response:</strong>
        <p>{response}</p>
      </div>
    </div>
  );
};

export default GeminiPractice;

