import { GoogleGenAI } from "@google/genai";
// import { GoogleGenerativeAI } from "@google/generative-ai";


// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey : "AIzaSyAKmcp5VOoxHbzE6MAtOKG42bPWFKjU1ts"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    // contents: "How array works?",
    contents: [
      {
        "role":"user",
        "parts":[{"text":"Hi, I am Ayush. I am 360 months old"}]
      },
      {
        "role":"model",
        "parts":[{"text":"Hi Ayush! It's great to meet you. How can I assist you today?"}]
      },
      {
        "role":"user",
        "parts":[{"text":"What is my age in years?"}]
      }
    ]
  });
  console.log(response.text);
}

main();