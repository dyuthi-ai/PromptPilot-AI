import { useState } from "react";
import { sendMessage } from "../services/api";

function Home() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const handleSend = async () => {
    if (!message.trim()) return;

    try {
      const aiReply = await sendMessage(message);
      setReply(aiReply);
    } catch (error) {
      console.error(error);
      setReply("Something went wrong!");
    }
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>ToastPilot AI</h1>

      <input
        type="text"
        placeholder="Ask me anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "300px",
          padding: "10px",
          marginRight: "10px",
        }}
      />

      <button onClick={handleSend}>
        Send
      </button>

      <h3>AI Response</h3>

      <p>{reply}</p>
    </div>
  );
}

export default Home;