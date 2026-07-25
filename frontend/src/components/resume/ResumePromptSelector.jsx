function ResumePromptSelector({
  promptOptions,
  selectedPrompt,
  setSelectedPrompt,
  quickPrompts,
  customPrompt,
  setCustomPrompt,
  resumeType,
  setResumeType,
  experience,
  setExperience,
  jobDescription,
  setJobDescription,
}) {
  return (
    <>
      {/* Prompt Style */}

      <div className="mb-10">
        <h2 className="text-2xl font-bold text-cyan-400 mb-5">
          Prompt Style
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {promptOptions.map((option) => (
            <div
              key={option.id}
              onClick={() => setSelectedPrompt(option)}
              className={`cursor-pointer rounded-2xl p-6 border transition

              ${
                selectedPrompt.id === option.id
                  ? "bg-cyan-500/20 border-cyan-400"
                  : "bg-slate-900 border-slate-700 hover:border-cyan-500"
              }`}
            >
              <h3 className="text-xl font-bold">
                {option.name}
              </h3>

              <p className="text-slate-400 mt-3">
                {option.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Prompt Ideas */}

      <div className="mb-10">
        <h2 className="text-2xl font-bold text-cyan-400 mb-5">
          Quick Prompt Ideas
        </h2>

        <div className="flex flex-wrap gap-3">
          {quickPrompts.map((chip) => (
            <button
              key={chip.label}
              onClick={() =>
                setCustomPrompt((prev) =>
                  prev
                    ? prev + "\n" + chip.value
                    : chip.value
                )
              }
              className="bg-slate-800 hover:bg-cyan-600 px-4 py-2 rounded-full transition"
            >
              {chip.label}
            </button>
          ))}
        </div>
      </div>

      {/* Additional Instructions */}

      <div className="mb-10">
        <h2 className="text-2xl font-bold text-cyan-400 mb-5">
          Additional AI Instructions
        </h2>

        <textarea
          rows={5}
          value={customPrompt}
          onChange={(e) => setCustomPrompt(e.target.value)}
          placeholder="Example:
Target Google
Improve ATS
Use Action Verbs
Highlight Projects"
          className="w-full bg-slate-900 rounded-2xl p-5 outline-none resize-none"
        />
      </div>

      {/* Resume Preferences */}

      <div className="bg-slate-900 rounded-3xl p-8 mb-10">
        <h2 className="text-2xl font-bold text-cyan-400 mb-6">
          Resume Preferences
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          <select
            value={resumeType}
            onChange={(e) => setResumeType(e.target.value)}
            className="bg-slate-800 rounded-xl p-4"
          >
            <option>Software Engineer</option>
            <option>Frontend Developer</option>
            <option>Backend Developer</option>
            <option>Full Stack Developer</option>
            <option>AI Engineer</option>
            <option>Data Analyst</option>
            <option>General</option>
          </select>

          <select
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="bg-slate-800 rounded-xl p-4"
          >
            <option>Fresher</option>
            <option>0-2 Years</option>
            <option>2-5 Years</option>
            <option>5+ Years</option>
          </select>
        </div>

        <textarea
          rows={6}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste Job Description (Optional)"
          className="w-full bg-slate-800 rounded-xl p-5 mt-6 resize-none"
        />
      </div>
    </>
  );
}

export default ResumePromptSelector;