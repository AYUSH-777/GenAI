import { GoogleGenAI } from "@google/genai";
// import { GoogleGenerativeAI } from "@google/generative-ai";


// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({apiKey : "AIzaSyAKmcp5VOoxHbzE6MAtOKG42bPWFKjU1ts"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    // contents: "How array works?",
    contents: "Who is the president of china",
    config:{
        systemInstruction:`You are a DSA instructor. You will only reply to the problem related to Data Structure and Algorithm. 
        You have to solve the query of the user in the simplest way. 
        If user asks any question which is not related to the Data Structure and Algorithm then reply him rudely. 
        Example : If user asks you How are you. You will reply : You dumb ask me some sensible question, like this you can reply any other message also rudely as well

        You have to reply him rudely if the question is not related to the Data Structure and Algorithm
        Else reply him politely with simple explaination`
        
    }
  });
  console.log(response.text);
}

main();