import { useState } from "react";
import { sendMessage } from "../services/api";
import { extractResumeText } from "../utils/resumeParser";
import FeedbackCard from "../components/ui/FeedbackCard";

function ResumeAI() {
    // ---------------- Prompt Styles ----------------

const promptOptions = [
  {
    id:0,
    name:"ATS Optimization",
    description:"Improve ATS score and keywords.",
    prompt:`
You are an ATS Resume Expert.

Analyze the resume for ATS compatibility.

Focus on:

- ATS Score
- Keywords
- Formatting
- Missing Sections
- Improvements
`
  },

  {
    id:1,
    name:"HR Recruiter",
    description:"Recruiter's point of view.",
    prompt:`
You are a Senior HR Manager.

Review the resume like you are hiring the candidate.

Focus on:

- Strengths
- Weaknesses
- Hiring Chances
- Improvements
`
  },

  {
    id:2,
    name:"Career Coach",
    description:"Career growth suggestions.",
    prompt:`
You are a Career Coach.

Improve this resume.

Suggest

- Better wording
- Strong achievements
- Better action verbs
- Better impact
`
  }

];
// ---------------- Quick Prompt Ideas ----------------

const quickPrompts = [

{
label:"🚀 ATS",
value:"Maximize ATS score."
},

{
label:"💼 HR View",
value:"Review like an HR recruiter."
},

{
label:"✨ Improve Grammar",
value:"Correct grammar."
},

{
label:"🎯 Freshers",
value:"Tailor for freshers."
},

{
label:"🏢 MNC",
value:"Make suitable for MNC companies."
},

{
label:"📈 Add Metrics",
value:"Improve achievements using measurable results."
},

{
label:"🛠 Strong Verbs",
value:"Use strong action verbs."
},

{
label:"🎨 Better Formatting",
value:"Suggest a cleaner resume format."
}

];
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [atsScore, setAtsScore] = useState("");

  const [weaknesses, setWeaknesses] = useState("");

  const [suggestions, setSuggestions] = useState("");

  const [improvedResume, setImprovedResume] = useState("");
  // Prompt Engineering

const [selectedPrompt, setSelectedPrompt] =
useState(promptOptions[0]);

const [customPrompt, setCustomPrompt] =
useState("");


const [generatedPrompt, setGeneratedPrompt] =
useState("");

const [showPrompt, setShowPrompt] =
useState(false);

const [jobDescription, setJobDescription] =
useState("");

const [resumeType, setResumeType] =
useState("Software Engineer");

const [experience, setExperience] =
useState("Fresher");
const [missingSkills, setMissingSkills] = useState("");

const [professionalSummary, setProfessionalSummary] = useState("");



const analyzeResume = async () => {

  if (!file) {
    alert("Please upload a resume.");
    return;
  }

  setLoading(true);

  try {

    const resumeText = await extractResumeText(file);

    const prompt = `

${selectedPrompt.prompt}

${customPrompt ? `Additional Instructions:

${customPrompt}
` : ""}

Resume Type:
${resumeType}

Experience Level:
${experience}

${jobDescription ? `Job Description:

${jobDescription}
` : ""}

Resume:

${resumeText}

Analyze the resume carefully.

Evaluate:

• ATS Compatibility

• Resume Formatting

• Grammar

• Technical Skills

• Keywords

• Achievements

• Projects

• Overall Professionalism

If a Job Description is provided,

compare the resume with it and identify missing skills.

Return ONLY in this format.

ATS Score:
85

Weaknesses:
- Point 1
- Point 2
- Point 3

Suggestions:
- Point 1
- Point 2
- Point 3

Missing Skills:
- Skill 1
- Skill 2
- Skill 3

Professional Summary:
Write a strong professional summary.

Improved Resume:
Rewrite the resume professionally.

`;

    // Save prompt for "View Prompt Used"
    setGeneratedPrompt(prompt);

    const response = await sendMessage(prompt);

    const atsMatch = response.match(
      /ATS Score:\s*([\s\S]*?)Weaknesses:/i
    );

    const weakMatch = response.match(
      /Weaknesses:\s*([\s\S]*?)Suggestions:/i
    );

    const suggestionMatch = response.match(
      /Suggestions:\s*([\s\S]*?)Missing Skills:/i
    );

    const skillMatch = response.match(
      /Missing Skills:\s*([\s\S]*?)Professional Summary:/i
    );

    const summaryMatch = response.match(
      /Professional Summary:\s*([\s\S]*?)Improved Resume:/i
    );

    const improvedMatch = response.match(
      /Improved Resume:\s*([\s\S]*)/i
    );

    setAtsScore(
      atsMatch
        ? atsMatch[1].replace("%", "").trim()
        : ""
    );

    setWeaknesses(
      weakMatch
        ? weakMatch[1].trim()
        : ""
    );

    setSuggestions(
      suggestionMatch
        ? suggestionMatch[1].trim()
        : ""
    );

    setMissingSkills(
      skillMatch
        ? skillMatch[1].trim()
        : ""
    );

    setProfessionalSummary(
      summaryMatch
        ? summaryMatch[1].trim()
        : ""
    );

    setImprovedResume(
      improvedMatch
        ? improvedMatch[1].trim()
        : ""
    );

  }

  catch (error) {

    console.error(error);

    alert("Unable to analyze resume.");

  }

  finally {

    setLoading(false);

  }

};



  const copyResume = () => {

    navigator.clipboard.writeText(improvedResume);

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



  const removeResume = () => {

    setFile(null);

    setAtsScore("");

    setWeaknesses("");

    setSuggestions("");

    setImprovedResume("");
    setMissingSkills("");

setProfessionalSummary("");

setGeneratedPrompt("");

setShowPrompt(false);

setCustomPrompt("");

setJobDescription("");

setResumeType("Software Engineer");

setExperience("Fresher");

  };
  const clearAll = () => {
  setFile(null);
  setAtsScore("");
  setWeaknesses("");
  setSuggestions("");
  setImprovedResume("");

  setSelectedPrompt(promptOptions[0]);
  setCustomPrompt("");

  setGeneratedPrompt("");
  setShowPrompt(false);
};



  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

  <div className="max-w-7xl mx-auto">

    {/* Header */}

    <div className="mb-10">

      <h1 className="text-5xl font-bold">
        📄 Resume AI
      </h1>
      {/* ---------------- Prompt Style ---------------- */}

<div className="mb-10">

  <h2 className="text-2xl font-bold text-cyan-400 mb-5">
    Prompt Style
  </h2>

  <div className="grid md:grid-cols-3 gap-5">

    {promptOptions.map((option) => (

      <div
        key={option.id}
        onClick={() => setSelectedPrompt(option)}
        className={`cursor-pointer rounded-2xl p-6 transition border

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
{/* ---------------- Quick Prompt Ideas ---------------- */}

<div className="mb-10">

  <h2 className="text-2xl font-bold text-cyan-400 mb-5">
    Quick Prompt Ideas
  </h2>

  <div className="flex flex-wrap gap-3">

    {quickPrompts.map((chip) => (

      <button
        key={chip.label}
        type="button"
        onClick={() =>
          setCustomPrompt((prev) =>
            prev
              ? prev + "\n" + chip.value
              : chip.value
          )
        }
        className="bg-slate-800 hover:bg-cyan-600 transition px-4 py-2 rounded-full"
      >

        {chip.label}

      </button>

    ))}

  </div>

</div>
{/* ---------------- Additional AI Instructions ---------------- */}

<div className="mb-10">

  <h2 className="text-2xl font-bold text-cyan-400 mb-5">
    Additional AI Instructions
  </h2>

  <textarea
    rows={5}
    value={customPrompt}
    onChange={(e) => setCustomPrompt(e.target.value)}
    placeholder={`Example:

Target Google

Use strong action verbs

Keep resume within one page

Highlight projects

Improve ATS score`}
    className="w-full bg-slate-900 rounded-2xl p-5 resize-none outline-none"
  />

</div>
{/* ---------------- Resume Details ---------------- */}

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

      <p className="text-slate-400 mt-3 text-lg">
        Upload your resume and let AI analyze it like an ATS system.
      </p>

    </div>



    {/* Upload Card */}

    <div className="bg-slate-900 rounded-3xl p-10 shadow-xl">

      <h2 className="text-2xl font-semibold mb-8">
        Upload Resume
      </h2>

      <label
        htmlFor="resume"
        className="
        border-2
        border-dashed
        border-cyan-500
        rounded-3xl
        h-72
        flex
        flex-col
        justify-center
        items-center
        cursor-pointer
        hover:bg-slate-800
        transition
        "
      >

        <div className="text-7xl">
          📄
        </div>

        <h3 className="text-2xl font-semibold mt-5">
          Drag & Drop Resume
        </h3>

        <p className="text-slate-400 mt-2">
          PDF or DOCX
        </p>

        <span
          className="
          mt-6
          bg-cyan-500
          px-6
          py-3
          rounded-xl
          "
        >
          Browse Files
        </span>

      </label>

      <input
        id="resume"
        type="file"
        accept=".pdf,.doc,.docx"
        className="hidden"
        onChange={(e) => setFile(e.target.files[0])}
      />

    </div>



    {/* Uploaded Resume */}

    {file && (

      <div className="bg-slate-900 rounded-3xl p-8 mt-8">

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-2xl font-semibold text-cyan-400">
              Uploaded Resume
            </h2>

            <p className="mt-4 text-xl">
              📄 {file.name}
            </p>

            <p className="text-slate-400 mt-2">
              {(file.size / 1024).toFixed(2)} KB
            </p>

            <p className="text-slate-400">
              {file.type}
            </p>

          </div>
{/* ---------------- Prompt Viewer ---------------- */}

<div className="mt-8">
<button
onClick={()=>setShowPrompt(!showPrompt)}
className="bg-slate-700 px-5 py-2 rounded-xl"
>
🧠 View Prompt Used
</button>

</div>

{showPrompt && generatedPrompt && (

<div className="bg-slate-900 rounded-3xl p-8 mt-8">

<h2 className="text-2xl font-bold text-cyan-400">
🧠 Prompt Sent to AI
</h2>

<pre className="whitespace-pre-wrap mt-5">
{generatedPrompt}
</pre>

</div>

)}
{/* ---------------- Missing Skills ---------------- */}

{missingSkills && (

<div className="bg-slate-900 rounded-3xl p-8">

<h2 className="text-2xl font-bold text-yellow-400 mb-6">
🚀 Missing Skills
</h2>

<pre className="whitespace-pre-wrap leading-8">
{missingSkills}
</pre>

</div>

)}


          <div className="flex gap-4">

            <button
              onClick={analyzeResume}
              disabled={loading}
              className="
              bg-cyan-500
              hover:bg-cyan-400
              disabled:bg-slate-700
              px-6
              py-3
              rounded-xl
              font-semibold
              "
            >

              {loading ? "Analyzing..." : "🤖 Analyze Resume"}

            </button>

            <button
              onClick={removeResume}
              className="
              bg-red-600
              hover:bg-red-500
              px-6
              py-3
              rounded-xl
              "
            >
              🗑 Remove
            </button>

          </div>

        </div>

      </div>

    )}



    {/* Loading */}

    {loading && (

      <div className="bg-slate-900 rounded-3xl p-8 mt-8">

        <div className="flex items-center gap-4">

          <div
            className="
            w-8
            h-8
            rounded-full
            border-4
            border-cyan-500
            border-t-transparent
            animate-spin
            "
          />

          <div>

            <h3 className="text-xl font-semibold">
              AI is analyzing your resume...
            </h3>

            <p className="text-slate-400 mt-2">
              Checking ATS score, keywords, formatting and improvements.
            </p>

          </div>

        </div>

      </div>

    )}
        {/* AI Results */}

    {atsScore && (

      <div className="space-y-8 mt-8">

        {/* ATS Score */}

        <div className="bg-slate-900 rounded-3xl p-8">

          <h2 className="text-3xl font-bold mb-8">
            📊 ATS Score
          </h2>

          <div className="flex items-center gap-10">

            <div
              className="
              w-44
              h-44
              rounded-full
              border-[12px]
              border-cyan-500
              flex
              items-center
              justify-center
              text-5xl
              font-bold
              "
            >
              {atsScore}%
            </div>
{/* ---------------- Professional Summary ---------------- */}

{professionalSummary && (

<div className="bg-slate-900 rounded-3xl p-8">

<h2 className="text-2xl font-bold text-cyan-400 mb-6">
📝 Professional Summary
</h2>

<div className="bg-slate-800 rounded-2xl p-6 whitespace-pre-wrap leading-8">

{professionalSummary}

</div>

</div>

)}
            <div>

<h3 className="text-3xl font-semibold">

{Number(atsScore)>=90
?"🟢 Outstanding Resume"

:Number(atsScore)>=80
?"🟢 Excellent Resume"

:Number(atsScore)>=70
?"🟡 Good Resume"

:Number(atsScore)>=60
?"🟠 Average Resume"

:"🔴 Needs Improvement"}

</h3>

<p className="text-slate-400 mt-4 text-lg">

AI evaluated your resume based on:

• ATS Compatibility

• Resume Formatting

• Keywords

• Readability

• Technical Skills

• Overall Professionalism

</p>

</div>

          </div>

        </div>


        {/* Weaknesses */}

        <div className="bg-slate-900 rounded-3xl p-8">

          <h2 className="text-2xl font-bold text-red-400 mb-6">
            ❌ Weak Points
          </h2>

          <pre className="whitespace-pre-wrap leading-8">
            {weaknesses}
          </pre>

        </div>


        {/* Suggestions */}

        <div className="bg-slate-900 rounded-3xl p-8">

          <h2 className="text-2xl font-bold text-green-400 mb-6">
            ✅ AI Suggestions
          </h2>

          <pre className="whitespace-pre-wrap leading-8">
            {suggestions}
          </pre>

        </div>


        {/* Improved Resume */}

        <div className="bg-slate-900 rounded-3xl p-8">

          <div className="flex justify-between items-center mb-8">

            <h2 className="text-2xl font-bold">
              ✨ Improved Resume
            </h2>
{/* ---------------- AI Improved Resume ---------------- */}

<div className="bg-slate-900 rounded-3xl p-8">

  <div className="flex flex-wrap justify-between items-center mb-8">

    <div>

      <h2 className="text-3xl font-bold">
        ✨ AI Improved Resume
      </h2>

      <p className="text-slate-400 mt-2">
        Optimized using AI suggestions for better ATS compatibility.
      </p>

    </div>

    <div className="flex flex-wrap gap-4">

      <button
        onClick={copyResume}
        className="bg-cyan-500 hover:bg-cyan-400 px-5 py-2 rounded-xl transition"
      >
        📋 Copy
      </button>

      <button
        onClick={downloadResume}
        className="bg-green-600 hover:bg-green-500 px-5 py-2 rounded-xl transition"
      >
        ⬇ Download
      </button>

    </div>

  </div>



</div>
</div>

          <pre className="whitespace-pre-wrap leading-8 bg-slate-800 p-6 rounded-2xl overflow-auto">
            {improvedResume}
          </pre>

        </div>
        {improvedResume && (

  <div className="mt-8">

    <FeedbackCard
      response={improvedResume}
      onImprove={setImprovedResume}
    />

  </div>

)}

      </div>

    )}

  </div>

</div>

  );

}

export default ResumeAI;