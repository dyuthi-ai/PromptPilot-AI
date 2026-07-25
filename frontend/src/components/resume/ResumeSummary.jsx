import { FaCopy, FaDownload } from "react-icons/fa";

function ResumeSummary({ professionalSummary }) {

  const copySummary = () => {
    navigator.clipboard.writeText(professionalSummary);
    alert("Professional Summary Copied!");
  };

  const downloadSummary = () => {
    const blob = new Blob(
      [professionalSummary],
      {
        type: "text/plain",
      }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "ProfessionalSummary.txt";

    link.click();
  };

  if (!professionalSummary) return null;

  return (

    <div className="bg-slate-900 rounded-3xl p-8 mt-10 shadow-lg">

      <div className="flex flex-wrap justify-between items-center mb-6">

        <div>

          <h2 className="text-3xl font-bold text-cyan-400">
            📝 Professional Summary
          </h2>

          <p className="text-slate-400 mt-2">
            AI-generated professional summary for your resume.
          </p>

        </div>

        <div className="flex gap-3 mt-4 md:mt-0">

          <button
            onClick={copySummary}
            className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 px-5 py-2 rounded-xl transition"
          >
            <FaCopy />
            Copy
          </button>

          <button
            onClick={downloadSummary}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-5 py-2 rounded-xl transition"
          >
            <FaDownload />
            Download
          </button>

        </div>

      </div>

      <div className="bg-slate-800 rounded-2xl p-6">

        <pre className="whitespace-pre-wrap leading-8 text-slate-200">
          {professionalSummary}
        </pre>

      </div>

    </div>

  );

}

export default ResumeSummary;