function ResumePromptViewer({
  generatedPrompt,
  showPrompt,
  setShowPrompt,
}) {

  return (

    <div className="mt-8">

      <button
        onClick={() => setShowPrompt(!showPrompt)}
        className="bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl transition"
      >
        🧠 {showPrompt ? "Hide Prompt Used" : "View Prompt Used"}
      </button>

      {showPrompt && generatedPrompt && (

        <div className="bg-slate-900 rounded-3xl p-8 mt-6 shadow-lg">

          <h2 className="text-2xl font-bold text-cyan-400 mb-5">
            🧠 Prompt Sent to AI
          </h2>

          <pre className="whitespace-pre-wrap leading-8 text-slate-200 bg-slate-800 rounded-2xl p-6 overflow-auto">
            {generatedPrompt}
          </pre>

        </div>

      )}

    </div>

  );

}

export default ResumePromptViewer;