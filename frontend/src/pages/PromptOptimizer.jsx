import { useState } from "react";
import { sendMessage } from "../services/api";
import FeedbackCard from "../components/ui/FeedbackCard";
function PromptOptimizer() {
  const [prompt, setPrompt] = useState("");
  const [optimized, setOptimized] = useState("");
  const [loading, setLoading] = useState(false);

  const optimizePrompt = async () => {
    if (!prompt.trim()) return;

    setLoading(true);

    try {
      const improved = await sendMessage(
        `You are an expert Prompt Engineer.

Improve the following prompt.

Return ONLY the improved prompt.

Prompt:
${prompt}`
      );

      setOptimized(improved);
    } catch {
      setOptimized("Failed to optimize prompt.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen p-8 text-white">
      <h1 className="text-4xl font-bold mb-8">
        Prompt Optimizer
      </h1>

      <textarea
        rows="8"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Write your prompt here..."
        className="w-full bg-slate-900 rounded-2xl p-5 outline-none"
      />

      <button
        onClick={optimizePrompt}
        className="mt-5 bg-cyan-500 px-6 py-3 rounded-xl hover:bg-cyan-600"
      >
        Optimize Prompt
      </button>

      {loading && (
        <p className="mt-6 text-cyan-400">
          Optimizing...
        </p>
      )}

      {optimized && (
  <>
    <div className="mt-8 bg-slate-900 rounded-2xl p-6">
      <h2 className="text-2xl mb-4 font-semibold">
        Optimized Prompt
      </h2>

      <p className="whitespace-pre-wrap">
        {optimized}
      </p>
    </div>

    <FeedbackCard
      response={optimized}
      onImprove={(improved) => {
        setOptimized(improved);
      }}
    />
  </>
)}
    </div>
  );
}

export default PromptOptimizer;