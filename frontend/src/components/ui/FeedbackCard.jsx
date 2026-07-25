import { useState } from "react";
import { sendMessage } from "../../services/api";
import toast from "react-hot-toast";
function FeedbackCard({ response, onImprove }) {

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showOptions, setShowOptions] = useState(false);

  const improvementOptions = [
    "More Detailed",
    "Shorter Response",
    "Add Examples",
    "Professional Tone",
    "Beginner Friendly",
    "Company Specific",
    "More Technical",
    "Simplify Explanation",
  ];
    const handleFeedback = (type) => {

    setFeedback(type);

    if (type === "Yes") {

      toast.success("😊 Thank you for your feedback!");

      setShowOptions(false);

    } else {

      setShowOptions(true);

    }

  };

  const improveResponse = async () => {

    if (!feedback) return;

    setLoading(true);

    const prompt = `
You are an AI assistant.

Improve the following response based on the user's feedback.

Response:

${response}

User wants:

${feedback}

Return ONLY the improved response.

Do not include any explanation.
`;

    try {

      const improved = await sendMessage(prompt);

      onImprove(improved);

      toast.success("✅ Response Improved!");

      setShowOptions(false);

    }

    catch {

      toast.error("Unable to improve response.");

    }

    setLoading(false);

  };
    return (

    <div className="mt-8 bg-slate-900 rounded-3xl border border-cyan-500/20 p-6">

      <h2 className="text-2xl font-bold text-cyan-400 mb-5">
        💬 Feedback
      </h2>

      <p className="text-slate-300 mb-6">
        Was this AI response helpful?
      </p>

      <div className="flex flex-wrap gap-4">

        <button
          onClick={() => handleFeedback("Yes")}
          className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold transition"
        >
          👍 Yes
        </button>

        <button
          onClick={() => handleFeedback("No")}
          className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-bold transition"
        >
          👎 No
        </button>

      </div>

      {showOptions && (

        <div className="mt-8">

          <label className="block mb-3 font-semibold text-cyan-400">
            Tell us how we can improve
          </label>

          <select
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full bg-slate-800 rounded-xl p-4 outline-none"
          >

            <option value="">Select an option</option>

            {improvementOptions.map((item) => (

              <option key={item}>
                {item}
              </option>

            ))}

          </select>

          <button
            onClick={improveResponse}
            disabled={loading || !feedback}
            className="mt-6 w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-3 rounded-xl font-bold hover:scale-[1.02] transition disabled:opacity-50"
          >
            {loading
              ? "Improving Response..."
              : "✨ Improve Response"}
          </button>

        </div>

      )}

    </div>

  );

}

export default FeedbackCard;