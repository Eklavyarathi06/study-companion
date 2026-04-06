import axios from "axios";

const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

export const generateAIResponse = async (prompt) => {
  // This will show in console - check if it prints undefined or your key
  console.log("API KEY:", API_KEY ? "✅ Key loaded" : "❌ Key is undefined");

  if (!API_KEY) {
    return "❌ API key not found. Check your .env file.";
  }

  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        max_tokens: 1024,
        messages: [
          {
            role: "system",
            content: "You are a helpful study assistant. Help students understand topics, generate summaries, create practice questions, and make flashcards."
          },
          {
            role: "user",
            content: prompt
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {
    const errMsg = error.response?.data?.error?.message || error.message;
    console.error("GROQ ERROR:", errMsg);
    return `❌ Error: ${errMsg}`;
  }
};