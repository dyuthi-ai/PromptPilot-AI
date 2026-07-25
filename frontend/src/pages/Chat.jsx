import { useState, useRef, useEffect } from "react";
import { FaRobot, FaUserCircle } from "react-icons/fa";
import { sendMessage } from "../services/api";
import PersonaSelector from "../components/PersonaSelector";
import FeedbackCard from "../components/ui/FeedbackCard";

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState(null);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const finalPrompt = selectedPersona
        ? `${selectedPersona.prompt}

User:
${userMessage}`
        : userMessage;

      const reply = await sendMessage(finalPrompt);

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "Something went wrong.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 text-white">

      <h1 className="text-4xl font-bold mb-6">
        AI Chat
      </h1>

      {/* Persona Selector */}
      <PersonaSelector
        selected={selectedPersona}
        setSelected={setSelectedPersona}
      />

      <div className="bg-slate-900 rounded-3xl p-6 h-[70vh] flex flex-col">

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">

          {messages.length === 0 && (
            <p className="text-slate-500">
              Start chatting with PromptPilot AI...
            </p>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex mb-5 ${
                msg.sender === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <div className="flex items-start gap-3">

  {msg.sender === "ai" && (
    <FaRobot
      size={28}
      className="text-cyan-400 mt-1"
    />
  )}

  <div className="max-w-[70%]">

    <div
      className={`rounded-2xl px-5 py-3 ${
        msg.sender === "user"
          ? "bg-cyan-500"
          : "bg-slate-800"
      }`}
    >
      {msg.text}
    </div>

    {msg.sender === "ai" &&
      index === messages.length - 1 && (
        <FeedbackCard
          response={msg.text}
          onImprove={(improved) => {
            setMessages((prev) =>
              prev.map((m, i) =>
                i === index
                  ? { ...m, text: improved }
                  : m
              )
            );
          }}
        />
      )}

  </div>

  {msg.sender === "user" && (
    <FaUserCircle
      size={28}
      className="text-white mt-1"
    />
  )}

</div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-cyan-400 animate-pulse mt-4">
              <FaRobot />
              <span>PromptPilot AI is thinking...</span>
            </div>
          )}

          <div ref={messagesEndRef} />

        </div>

        {/* Input */}
        <div className="flex gap-4 mt-6">

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
            placeholder="Type your prompt..."
            className="flex-1 rounded-xl bg-slate-800 p-4 outline-none"
          />

          <button
            onClick={handleSend}
            className="bg-cyan-500 hover:bg-cyan-600 px-8 rounded-xl"
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}

export default Chat;