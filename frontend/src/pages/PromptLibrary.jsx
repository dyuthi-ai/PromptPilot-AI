import { useState } from "react";
import { FaTrash, FaCopy } from "react-icons/fa";
import FeedbackCard from "../components/ui/FeedbackCard";
import toast from "react-hot-toast";
function PromptLibrary() {
  const [prompt, setPrompt] = useState("");
const [selectedPrompt, setSelectedPrompt] = useState("");
  const [prompts, setPrompts] = useState([
    {
      id: 1,
      title: "Blog Writer",
      text: "Write a professional blog about AI.",
    },
  ]);

  const savePrompt = () => {
    if (!prompt.trim()) return;

    const newPrompt = {
      id: Date.now(),
      title: `Prompt ${prompts.length + 1}`,
      text: prompt,
    };

    setPrompts([...prompts, newPrompt]);
    setPrompt("");
  };

  const deletePrompt = (id) => {
    setPrompts(prompts.filter((item) => item.id !== id));
  };

  const copyPrompt = (text) => {
  navigator.clipboard.writeText(text);
  setSelectedPrompt(text);
  toast.success("Prompt copied!");
};

  return (
    <div className="min-h-screen p-8 text-white">

      <h1 className="text-4xl font-bold mb-8">
        Prompt Library
      </h1>

      <textarea
        rows="5"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Write a prompt..."
        className="w-full bg-slate-900 rounded-xl p-5"
      />

      <button
        onClick={savePrompt}
        className="mt-5 bg-cyan-500 px-6 py-3 rounded-xl hover:bg-cyan-600"
      >
        Save Prompt
      </button>

      <div className="grid md:grid-cols-2 gap-6 mt-10">

        {prompts.map((item) => (

          <div
            key={item.id}
            className="bg-slate-900 rounded-2xl p-6"
          >

            <h2 className="text-xl font-semibold">
              {item.title}
            </h2>

            <p className="mt-3 text-slate-300">
              {item.text}
            </p>

            <div className="flex gap-4 mt-6">

              <button
                onClick={() => copyPrompt(item.text)}
              >
                <FaCopy />
              </button>

              <button
                onClick={() => deletePrompt(item.id)}
              >
                <FaTrash />
              </button>

            </div>

          </div>

        ))}
{selectedPrompt && (
  <div className="mt-10">
    <FeedbackCard
      response={selectedPrompt}
      onImprove={(improved) => {
        setSelectedPrompt(improved);

        setPrompts((prev) =>
          prev.map((item) =>
            item.text === selectedPrompt
              ? { ...item, text: improved }
              : item
          )
        );
      }}
    />
  </div>
)}
      </div>

    </div>
  );
}

export default PromptLibrary;