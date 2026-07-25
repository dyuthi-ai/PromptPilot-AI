import { useState } from "react";
import { sendMessage } from "../services/api";
import FeedbackCard from "../components/ui/FeedbackCard";
function EmailGenerator() {
    const promptOptions = [

  {
    id: 0,
    name: "Professional",
    description: "Formal business communication.",
    prompt: `
You are an expert business communication writer.

Write a professional email.

Use formal language.

Keep it concise.

Use proper grammar.

Maintain professionalism.
`
  },

  {
    id: 1,
    name: "Persuasive",
    description: "Convince the reader politely.",
    prompt: `
You are an expert persuasive email writer.

Write a convincing email.

Use polite language.

Highlight benefits.

Create urgency when appropriate.

End with a strong call to action.
`
  },

  {
    id: 2,
    name: "Friendly",
    description: "Warm and conversational.",
    prompt: `
You are an expert communication assistant.

Write a friendly email.

Sound natural.

Be polite.

Maintain professionalism.

End positively.
`
  }

];
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  const [language, setLanguage] = useState("English");
  const [mode, setMode] = useState("Generate");
  const [selectedPrompt, setSelectedPrompt] =
useState(promptOptions[0]);

const [customPrompt, setCustomPrompt] =
useState("");

const [generatedPrompt, setGeneratedPrompt] =
useState("");

const [showPrompt, setShowPrompt] =
useState(false);

  const templates = [
    {
      title: "Leave Request",
      prompt: "Write a leave request email to my professor."
    },
    {
      title: "Job Application",
      prompt: "Write a professional job application email."
    },
    {
      title: "Meeting Request",
      prompt: "Write a meeting request email."
    },
    {
      title: "Thank You",
      prompt: "Write a thank you email."
    },
    {
      title: "Follow Up",
      prompt: "Write a follow up email."
    },
    {
      title: "Resignation",
      prompt: "Write a resignation email."
    }
  ];

const quickPrompts = [

  {
    label: "😊 Friendly",
    value: "Use a warm and friendly tone."
  },

  {
    label: "💼 Professional",
    value: "Maintain a professional writing style."
  },

  {
    label: "⚡ Short",
    value: "Keep the email under 150 words."
  },

  {
    label: "📄 Detailed",
    value: "Explain everything in detail."
  },

  {
    label: "🙏 Polite",
    value: "Use very polite language."
  },

  {
    label: "🎯 HR Friendly",
    value: "Write specifically for HR professionals."
  },

  {
    label: "🌍 Simple English",
    value: "Write using simple English."
  },

  {
    label: "✔ Call To Action",
    value: "End with a strong call to action."
  }

];
const generate = async () => {

  if (!prompt.trim()) return;

  setLoading(true);

  let finalPrompt = "";

  // ---------------- GENERATE MODE ----------------

  if (mode === "Generate") {

    finalPrompt = `

${selectedPrompt.prompt}

${customPrompt}

You are an AI Email Assistant.

Generate a professional email.

User Request:
${prompt}

Email Tone:
${tone}

Target Length:
${length}

Language:
${language}

Requirements:

• Write naturally like a human.

• Use proper grammar.

• Include an attractive Subject.

• Include Greeting.

• Write a clear email body.

• Keep paragraphs short.

• End with a professional Closing.

• Return only the email.

`;

  }

  // ---------------- IMPROVE MODE ----------------

  else {

    finalPrompt = `

${selectedPrompt.prompt}

${customPrompt}

You are an expert Email Editor.

Improve the following email.

Correct:

• Grammar

• Spelling

• Tone

• Readability

• Professionalism

Do NOT change the meaning.

Email:

${prompt}

Tone:
${tone}

Language:
${language}

Return only the improved email.

`;

  }

  // Save prompt for "View Prompt Used"

  setGeneratedPrompt(finalPrompt);

  try {

    const response = await sendMessage(finalPrompt);

    setResult(response);

  }

  catch {

    setResult("Something went wrong.");

  }

  finally {

    setLoading(false);

  }

};

  const copyEmail = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
  };

  const downloadEmail = () => {
    if (!result) return;

    const blob = new Blob([result], {
      type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Email.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  const wordCount = result
    ? result.trim().split(/\s+/).length
    : 0;

  const characterCount = result.length;
    return (
    <div className="min-h-screen bg-slate-950 text-white">

      <div className="max-w-7xl mx-auto px-8 py-8">

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-5xl font-bold">
            ✉️ Email AI Assistant
          </h1>

          <p className="text-slate-400 mt-3">
            Generate professional emails in seconds using AI.
          </p>

        </div>

{/* ---------------- Prompt Engineering Style ---------------- */}

<div className="mt-10 mb-10">

  <h2 className="text-2xl font-bold text-cyan-400 mb-5">
    🧠 Prompt Engineering Style
  </h2>

  <div className="grid md:grid-cols-3 gap-5">

    {promptOptions.map((option) => (

      <div
        key={option.id}
        onClick={() => setSelectedPrompt(option)}
        className={`cursor-pointer rounded-2xl p-6 transition-all duration-300 border

        ${
          selectedPrompt.id === option.id
            ? "bg-cyan-500/20 border-cyan-400 scale-105"
            : "bg-slate-900 border-slate-700 hover:border-cyan-500 hover:scale-105"
        }`}

      >

        <h3 className="text-lg font-bold">

          {option.name}

        </h3>

        <p className="text-slate-400 mt-3">

          {option.description}

        </p>

      </div>

    ))}

  </div>
{/* ---------------- Quick Prompt Ideas ---------------- */}

<div className="mb-10">

  <h2 className="text-2xl font-bold text-cyan-400 mb-5">
    💡 Quick Prompt Ideas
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

        className="bg-slate-900 hover:bg-cyan-600 transition px-5 py-3 rounded-full"

      >

        {chip.label}

      </button>

    ))}

  </div>

</div>
{/* ---------------- Custom Prompt ---------------- */}

<div className="mb-10">

  <h2 className="text-2xl font-bold text-cyan-400 mb-5">
    ✍️ Additional AI Instructions
  </h2>

  <textarea

    rows={5}

    value={customPrompt}

    onChange={(e) => setCustomPrompt(e.target.value)}

    placeholder={`Example:

Write in simple English.

Mention my achievements.

Keep it under 150 words.

Sound confident.

Write for HR.

End politely.`}

    className="w-full bg-slate-900 rounded-2xl p-5 resize-none outline-none"

  />

</div>
</div>

        {/* Templates */}

        <div className="grid md:grid-cols-3 gap-4 mb-8">

          {templates.map((item) => (

            <button
              key={item.title}
              onClick={() => setPrompt(item.prompt)}
              className="bg-slate-900 hover:bg-slate-800 rounded-2xl p-5 transition text-left"
            >

              <h3 className="font-semibold text-lg">
                {item.title}
              </h3>

              <p className="text-sm text-slate-400 mt-2">
                Click to use this template
              </p>

            </button>

          ))}

        </div>



        {/* Main Workspace */}

        <div className="grid lg:grid-cols-2 gap-8">



          {/* LEFT PANEL */}

          <div className="bg-slate-900 rounded-3xl p-6">

            <h2 className="text-2xl font-semibold mb-6">
              Email Settings
            </h2>

            <div className="flex gap-4 mb-6">

<button
onClick={()=>setMode("Generate")}
className={`px-5 py-2 rounded-xl ${
mode==="Generate"
? "bg-cyan-500"
: "bg-slate-800"
}`}
>
✨ Generate
</button>

<button
onClick={()=>setMode("Improve")}
className={`px-5 py-2 rounded-xl ${
mode==="Improve"
? "bg-cyan-500"
: "bg-slate-800"
}`}
>
📝 Improve
</button>

</div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">

              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="bg-slate-800 rounded-xl p-3 outline-none"
              >
                <option>Professional</option>
                <option>Formal</option>
                <option>Friendly</option>
                <option>Persuasive</option>
                <option>Apology</option>
              </select>



              <select
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="bg-slate-800 rounded-xl p-3 outline-none"
              >
                <option>Short</option>
                <option>Medium</option>
                <option>Detailed</option>
              </select>



              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-800 rounded-xl p-3 outline-none"
              >
                <option>English</option>
                <option>French</option>
                <option>Spanish</option>
                <option>German</option>
              </select>

            </div>



            <textarea
              rows={14}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the email you want to generate..."
              className="w-full bg-slate-800 rounded-2xl p-5 resize-none outline-none"
            />



            <button
              onClick={generate}
              disabled={loading}
              className="w-full mt-5 bg-cyan-500 hover:bg-cyan-400 rounded-xl py-4 font-semibold transition"
            >

              {loading ? "Generating..." : "Generate Email"}

            </button>

          </div>





          {/* RIGHT PANEL */}

          <div className="bg-slate-900 rounded-3xl p-6 flex flex-col">

            <div className="flex items-center justify-between mb-5">

              <h2 className="text-2xl font-semibold">
                AI Response
              </h2>

              {result && (

                <div className="flex gap-3">

                  <button
                    onClick={copyEmail}
                    className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700"
                  >
                    📋 Copy
                  </button>

                  <button
                    onClick={downloadEmail}
                    className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700"
                  >
                    ⬇ Download
                  </button>

                  <button
                    onClick={generate}
                    className="bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700"
                  >
                    🔄 Retry
                  </button>

                </div>

              )}

            </div>



            <div className="flex-1 bg-slate-800 rounded-2xl p-6 overflow-y-auto min-h-[550px]">

              {!loading && !result && (

                <div className="h-full flex items-center justify-center text-slate-500 text-center">

                  <div>

                    <div className="text-6xl mb-5">
                      ✉️
                    </div>

                    <h3 className="text-xl font-semibold mb-3">
                      Ready to generate
                    </h3>

                    <p>
                      Enter your prompt on the left and click
                      <br />
                      <span className="text-cyan-400">
                        Generate Email
                      </span>
                    </p>

                  </div>

                </div>

              )}

              {loading && (

                <div className="flex items-center justify-center h-full">

                  <div className="text-center">

                    <div className="animate-pulse text-5xl mb-5">
                      🤖
                    </div>

                    <p className="text-cyan-400">
                      AI is writing your email...
                    </p>

                  </div>

                </div>

              )}

            {result && (
  <>
    <div className="mt-8 bg-slate-900 rounded-2xl p-6">
      <h2 className="text-2xl font-bold mb-4">
        Generated Email
      </h2>

      <div className="whitespace-pre-wrap">
        {result}
      </div>
    </div>

    <FeedbackCard
      response={result}
      onImprove={(improved) => {
        setResult(improved);
      }}
    />
  </>
)}

            </div>

          </div>

        </div>





        {/* Tips */}

        <div className="grid md:grid-cols-3 gap-5 mt-10">

          <div className="bg-slate-900 rounded-2xl p-5">

            <h3 className="font-semibold mb-3">
              💼 Professional
            </h3>

            <p className="text-slate-400 text-sm">
              Perfect for business emails,
              office communication,
              HR requests and official letters.
            </p>

          </div>

          <div className="bg-slate-900 rounded-2xl p-5">

            <h3 className="font-semibold mb-3">
              ⚡ AI Powered
            </h3>

            <p className="text-slate-400 text-sm">
              Generates polished emails
              in seconds using AI with
              customizable tone and length.
            </p>

          </div>

          <div className="bg-slate-900 rounded-2xl p-5">

            <h3 className="font-semibold mb-3">
              🌍 Multiple Languages
            </h3>

            <p className="text-slate-400 text-sm">
              Generate emails in different
              languages with just one click.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EmailGenerator;