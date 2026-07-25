import { FaCopy, FaDownload } from "react-icons/fa";

function ResumeSuggestions({ suggestions }) {

  if (!suggestions) return null;

  const copySuggestions = () => {
    navigator.clipboard.writeText(suggestions);
    alert("Suggestions Copied!");
  };

  const downloadSuggestions = () => {
    const blob = new Blob(
      [suggestions],
      {
        type: "text/plain",
      }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "ResumeSuggestions.txt";

    link.click();
  };

  return (

    <div className="bg-slate-900 rounded-3xl p-8 mt-8 shadow-lg">

      <div className="flex flex-wrap justify-between items-center mb-6">

        <div>

          <h2 className="text-3xl font-bold text-green-400">
            ✅ AI Suggestions
          </h2>

          <p className="text-slate-400 mt-2">
            Recommendations to improve your resume and ATS score.
          </p>

        </div>

        <div className="flex gap-3 mt-4 md:mt-0">

          <button
            onClick={copySuggestions}
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 px-5 py-2 rounded-xl transition"
          >
            <FaCopy />
            Copy
          </button>

          <button
            onClick={downloadSuggestions}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-5 py-2 rounded-xl transition"
          >
            <FaDownload />
            Download
          </button>

        </div>

      </div>

      <div className="bg-slate-800 rounded-2xl p-6">

        <pre className="whitespace-pre-wrap leading-8 text-slate-200">
          {suggestions}
        </pre>

      </div>

    </div>

  );

}

export default ResumeSuggestions;