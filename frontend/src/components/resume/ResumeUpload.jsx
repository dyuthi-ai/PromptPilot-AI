import { sendMessage } from "../../services/api";
import { extractResumeText } from "../../utils/resumeParser";

function ResumeUpload({
  file,
  setFile,

  loading,
  setLoading,

  selectedPrompt,
  customPrompt,
  resumeType,
  experience,
  jobDescription,

  setGeneratedPrompt,

  setAtsScore,
  setProfessionalSummary,
  setWeaknesses,
  setSuggestions,
  setMissingSkills,
  setImprovedResume,
}) {

  const analyzeResume = async () => {

    if (!file) {
      alert("Please upload a resume.");
      return;
    }

    setLoading(true);

    try {

      const resumeText = await extractResumeText(file);

      const prompt = `

${selectedPrompt?.prompt || ""}

${customPrompt}

Resume Role:
${resumeType}

Experience:
${experience}

${jobDescription ? `Job Description:

${jobDescription}` : ""}

Resume:

${resumeText}

Analyze the resume.

Return ONLY in this format.

ATS Score:
85

Weaknesses:
- Point

Suggestions:
- Point

Missing Skills:
- Skill

Professional Summary:
Write summary

Improved Resume:
Rewrite professionally.

`;

      setGeneratedPrompt(prompt);

      const response = await sendMessage(prompt);

      const ats =
        response.match(
          /ATS Score:\s*([\s\S]*?)Weaknesses:/i
        );

      const weak =
        response.match(
          /Weaknesses:\s*([\s\S]*?)Suggestions:/i
        );

      const suggest =
        response.match(
          /Suggestions:\s*([\s\S]*?)Missing Skills:/i
        );

      const skills =
        response.match(
          /Missing Skills:\s*([\s\S]*?)Professional Summary:/i
        );

      const summary =
        response.match(
          /Professional Summary:\s*([\s\S]*?)Improved Resume:/i
        );

      const improved =
        response.match(
          /Improved Resume:\s*([\s\S]*)/i
        );

      setAtsScore(
        ats
          ? ats[1].replace("%", "").trim()
          : ""
      );

      setWeaknesses(
        weak
          ? weak[1].trim()
          : ""
      );

      setSuggestions(
        suggest
          ? suggest[1].trim()
          : ""
      );

      setMissingSkills(
        skills
          ? skills[1].trim()
          : ""
      );

      setProfessionalSummary(
        summary
          ? summary[1].trim()
          : ""
      );

      setImprovedResume(
        improved
          ? improved[1].trim()
          : ""
      );

    }

    catch (err) {

      console.log(err);

      alert("Unable to analyze resume.");

    }

    finally {

      setLoading(false);

    }

  };

  return (

    <div className="bg-slate-900 rounded-3xl p-8">

      <h2 className="text-3xl font-bold mb-8">
        Upload Resume
      </h2>

      <label
        htmlFor="resume"
        className="border-2 border-dashed border-cyan-500 rounded-3xl h-64 flex flex-col justify-center items-center cursor-pointer hover:bg-slate-800 transition"
      >

        <div className="text-6xl">
          📄
        </div>

        <h3 className="mt-5 text-2xl">
          Drag & Drop Resume
        </h3>

        <p className="text-slate-400 mt-2">
          PDF / DOC / DOCX
        </p>

      </label>

      <input
        id="resume"
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={(e)=>setFile(e.target.files[0])}
      />

      {file && (

        <div className="mt-8 bg-slate-800 rounded-2xl p-6">

          <h3 className="text-xl font-bold">
            Uploaded Resume
          </h3>

          <p className="mt-4">
            📄 {file.name}
          </p>

          <p className="text-slate-400">
            {(file.size/1024).toFixed(2)} KB
          </p>

          <button

            onClick={analyzeResume}

            disabled={loading}

            className="mt-6 w-full bg-cyan-500 hover:bg-cyan-400 py-4 rounded-xl font-bold"

          >

            {loading
              ? "Analyzing..."
              : "🤖 Analyze Resume"}

          </button>

        </div>

      )}

    </div>

  );

}

export default ResumeUpload;