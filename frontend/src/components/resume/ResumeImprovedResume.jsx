import { FaCopy, FaDownload } from "react-icons/fa";
import FeedbackCard from "../ui/FeedbackCard";

function ResumeImprovedResume({
  improvedResume,
  setImprovedResume,
}) {

  if (!improvedResume) return null;

  const copyResume = () => {
    navigator.clipboard.writeText(improvedResume);
    alert("Resume Copied!");
  };

  const downloadResume = () => {

    const blob = new Blob(
      [improvedResume],
      {
        type: "text/plain",
      }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "ImprovedResume.txt";

    link.click();

  };

  return (

    <div className="bg-slate-900 rounded-3xl p-8 mt-8 shadow-lg">

      <div className="flex flex-wrap justify-between items-center mb-8">

        <div>

          <h2 className="text-3xl font-bold text-cyan-400">
            ✨ AI Improved Resume
          </h2>

          <p className="text-slate-400 mt-2">
            Optimized resume generated using AI.
          </p>

        </div>

        <div className="flex gap-3 mt-4 md:mt-0">

          <button
            onClick={copyResume}
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 px-5 py-2 rounded-xl transition"
          >
            <FaCopy />
            Copy
          </button>

          <button
            onClick={downloadResume}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-5 py-2 rounded-xl transition"
          >
            <FaDownload />
            Download
          </button>

        </div>

      </div>

      <div className="bg-slate-800 rounded-2xl p-6">

        <pre className="whitespace-pre-wrap leading-8 text-slate-200 overflow-auto">
          {improvedResume}
        </pre>

      </div>

      {/* Feedback */}

      <FeedbackCard
        response={improvedResume}
        onImprove={(improved) => setImprovedResume(improved)}
      />

    </div>

  );

}

export default ResumeImprovedResume;