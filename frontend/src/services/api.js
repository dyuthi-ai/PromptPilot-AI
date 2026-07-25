import axios from "axios";

const API = axios.create({
  baseURL: "https://prompt-pilot-ai-backend.onrender.com",
});

export const sendMessage = async (message) => {
  const response = await API.post("/chat", {
    message: message,
  });

  return response.data.reply;
};