import { useState } from "react";
import { sendMessage } from "../services/api";
import jsPDF from "jspdf";
import FeedbackCard from "../components/ui/FeedbackCard";
import toast from "react-hot-toast";
function BlogAi() {

  const promptOptions = [
    {
      id: 0,
      name: "Professional",
      description: "Formal writing for reports and articles.",
      prompt: `
You are an expert blog writer.

Write a professional and informative blog.

Use a formal tone.

Use proper headings and sub-headings.

Keep the content educational.
`
    },

    {
      id: 1,
      name: "SEO Optimized",
      description: "Google-friendly content with keywords.",
      prompt: `
You are an SEO expert.

Write an SEO optimized blog.

Use H1 and H2 headings.

Naturally include keywords.

Write a meta description.

End with FAQs.
`
    },

    {
      id: 2,
      name: "Storytelling",
      description: "Engaging narrative style.",
      prompt: `
You are a creative storyteller.

Turn the topic into an engaging story.

Use emotional language.

Keep readers curious.

End with a memorable conclusion.
`
    }
  ];



  const quickPrompts = [

    {
      label: "😊 Simple English",
      value: "Write using very simple English."
    },

    {
      label: "📚 Real Examples",
      value: "Support ideas using real-life examples."
    },

    {
      label: "🎯 Beginners",
      value: "Assume the reader has zero knowledge."
    },

    {
      label: "😂 Funny",
      value: "Use light humor naturally."
    },

    {
      label: "💼 Professional",
      value: "Maintain a professional writing style."
    },

    {
      label: "📖 Storytelling",
      value: "Write like an engaging story."
    },

    {
      label: "🚀 SEO",
      value: "Optimize for search engines."
    },

    {
      label: "✔ Bullet Points",
      value: "Use bullet points wherever suitable."
    },

    {
      label: "📊 Statistics",
      value: "Include relevant statistics whenever possible."
    },

    {
      label: "❓ FAQs",
      value: "End with a Frequently Asked Questions section."
    }

  ];


 const wordCount = {
    Short: "300-500 words",
    Medium: "700-1000 words",
    Long: "1500-2000 words"
  };
  // ---------------- STATES ----------------
 
const [topic, setTopic] = useState("");
const [audience, setAudience] = useState("Students");
const [tone, setTone] = useState("Professional");
const [length, setLength] = useState("Medium");
const [keywords, setKeywords] = useState("");

const [blog, setBlog] = useState("");
const [loading, setLoading] = useState(false);

// Prompt Engineering
const [selectedPrompt, setSelectedPrompt] = useState(promptOptions[0]);
const [customPrompt, setCustomPrompt] = useState("");

// Show Prompt Used
const [generatedPrompt, setGeneratedPrompt] = useState("");
const [showPrompt, setShowPrompt] = useState(false);
// Copy Blog
const copyBlog = () => {
  navigator.clipboard.writeText(blog);
  toast.success("Blog copied successfully!");
};

// Clear Everything
const clearAll = () => {
  setTopic("");
  setAudience("Students");
  setTone("Professional");
  setLength("Medium");
  setKeywords("");

  setCustomPrompt("");
  setSelectedPrompt(promptOptions[0]);

  setBlog("");

  setGeneratedPrompt("");
  setShowPrompt(false);
};
const prompt = `
${selectedPrompt.prompt}

${customPrompt}

You are an expert blog writer.

Generate a complete blog based on the following details.

Topic:
${topic}

Target Audience:
${audience}

Writing Tone:
${tone}

Target Length:
${wordCount[length]}

SEO Keywords:
${keywords}

IMPORTANT INSTRUCTIONS:

• Write naturally like a human.

• Keep the blog between ${wordCount[length]}.

• Never repeat the same ideas.

• Use easy-to-read paragraphs.

• Add practical examples wherever suitable.

• Include bullet points whenever necessary.

• Maintain logical flow between sections.

• Do NOT use placeholder text.

• Use Markdown formatting.

The blog must contain:

# Attractive Title

## Introduction

## Main Content

Use multiple H2 and H3 headings.

Explain each heading clearly.

Include examples if appropriate.

Use bullet points whenever useful.

## Key Takeaways

Summarize the important points.

## Conclusion

Provide a meaningful conclusion.

## Call To Action

Encourage readers to take action.

If SEO keywords are provided:

• Use the primary keyword naturally in the title.

• Mention it in the introduction.

• Include it in one heading.

• Use it naturally throughout the article.

• Mention it once again in the conclusion.

Never stuff keywords.

Return ONLY the blog.
`;

// Download PDF
const downloadPDF = () => {
  const doc = new jsPDF();

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("PromptPilot AI - Blog", 20, 20);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  const lines = doc.splitTextToSize(blog, 170);

  doc.text(lines, 20, 35);

  doc.save("PromptPilot_Blog.pdf");
};
const generateBlog = async () => {
  if (!topic.trim()) {
    toast.error("Please enter a blog topic.");
    return;
  }

  setLoading(true);

  const prompt = `
${selectedPrompt.prompt}

${customPrompt}

Topic:
${topic}

Target Audience:
${audience}

Tone:
${tone}

Length:
${wordCount[length]}

SEO Keywords:
${keywords}

Requirements:

• Attractive title

• Introduction

• Proper H2 and H3 headings

• Rich, informative content

• Bullet points where appropriate

• Real-life examples wherever possible

• Strong conclusion

• Call to Action

Write naturally like a human.

Avoid repetition.

Use Markdown formatting.
`;

  // Save the prompt so it can be viewed later
  setGeneratedPrompt(prompt);

  try {
    const reply = await sendMessage(prompt);

setBlog(reply);

toast.success("Blog generated successfully!");
  } catch (error) {
    console.error(error);
    toast.error("Failed to generate blog.");
setBlog("Something went wrong while generating the blog.");
  }

  setLoading(false);
};
return (
  <div className="min-h-screen bg-slate-950 text-white p-8">

    <h1 className="text-4xl font-bold mb-8">
      ✍️ Blog AI
    </h1>

    {/* ---------------- Prompt Style ---------------- */}

    <div className="mb-8">

      <h2 className="text-xl font-bold mb-5 text-cyan-400">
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
            }

            `}
          >

            <h3 className="font-bold text-lg">

              {option.name}

            </h3>

            <p className="text-slate-400 mt-3">

              {option.description}

            </p>

          </div>

        ))}

      </div>

    </div>

    {/* ---------------- Quick Prompt Chips ---------------- */}

    <div className="mb-8">

      <h2 className="text-xl font-bold mb-4 text-cyan-400">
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
            className="bg-slate-800 hover:bg-cyan-600 transition px-4 py-2 rounded-full"
          >

            {chip.label}

          </button>

        ))}

      </div>

    </div>

    {/* ---------------- Custom Prompt ---------------- */}

    <div className="mb-8">

      <h2 className="text-xl font-bold mb-4 text-cyan-400">
        Additional AI Instructions
      </h2>

      <textarea
        rows={5}
        value={customPrompt}
        onChange={(e) => setCustomPrompt(e.target.value)}
        placeholder="Example:
Write in simple English.
Include statistics.
Add real-world examples.
Use storytelling."
        className="w-full rounded-xl bg-slate-900 p-5 outline-none resize-none"
      />

    </div>

    {/* ---------------- Blog Form ---------------- */}

    <div className="bg-slate-900 rounded-3xl p-8 space-y-6">

      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Blog Topic"
        className="w-full bg-slate-800 rounded-xl p-4"
      />

      <div className="grid md:grid-cols-3 gap-5">

        <select
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          className="bg-slate-800 rounded-xl p-4"
        >

          <option>Students</option>
          <option>Professionals</option>
          <option>Developers</option>
          <option>Business Owners</option>

        </select>

        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          className="bg-slate-800 rounded-xl p-4"
        >

          <option>Professional</option>
          <option>Friendly</option>
          <option>Creative</option>
          <option>Formal</option>

        </select>

        <select
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="bg-slate-800 rounded-xl p-4"
        >

          <option>Short</option>
          <option>Medium</option>
          <option>Long</option>

        </select>

      </div>

      <input
        value={keywords}
        onChange={(e) => setKeywords(e.target.value)}
        placeholder="SEO Keywords"
        className="w-full bg-slate-800 rounded-xl p-4"
      />

      <div className="flex flex-wrap gap-4">

        <button
          onClick={generateBlog}
          className="bg-cyan-500 hover:bg-cyan-600 px-8 py-3 rounded-xl"
        >
          Generate Blog
        </button>

        <button
          onClick={() => setShowPrompt(!showPrompt)}
          className="bg-slate-700 hover:bg-slate-600 px-8 py-3 rounded-xl"
        >
          {showPrompt ? "Hide Prompt" : "View Prompt Used"}
        </button>

      </div>

      {loading && (

        <p className="text-cyan-400">

          PromptPilot AI is writing your blog...

        </p>

      )}

    </div>
          {/* ---------------- Prompt Viewer ---------------- */}

      {showPrompt && generatedPrompt && (

        <div className="mt-8 bg-slate-900 rounded-3xl p-8">

          <h2 className="text-2xl font-bold text-cyan-400 mb-5">
            🧠 Prompt Sent to AI
          </h2>

          <pre className="whitespace-pre-wrap text-slate-300 leading-8 overflow-auto">
            {generatedPrompt}
          </pre>

        </div>

      )}

      {/* ---------------- Blog Output ---------------- */}

      {blog && (

        <div className="mt-8 bg-slate-900 rounded-3xl p-8">

          <div className="flex flex-wrap gap-4 justify-end mb-6">

            <button
              onClick={copyBlog}
              className="bg-green-500 hover:bg-green-600 px-5 py-2 rounded-xl"
            >
              📋 Copy
            </button>

            <button
              onClick={generateBlog}
              className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-xl"
            >
              🔄 Regenerate
            </button>

            <button
              onClick={downloadPDF}
              className="bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-xl"
            >
              📄 Download PDF
            </button>

            <button
              onClick={clearAll}
              className="bg-red-500 hover:bg-red-600 px-5 py-2 rounded-xl"
            >
              🗑 Clear
            </button>

          </div>

          <h2 className="text-2xl font-bold text-cyan-400 mb-6">
            ✨ Generated Blog
          </h2>

          <div className="bg-slate-800 rounded-2xl p-8 whitespace-pre-wrap leading-8 text-slate-100 overflow-auto">

            {blog}

          </div>

        </div>

      )}
{blog && (

  <div className="mt-8">

    <FeedbackCard
      response={blog}
      onImprove={setBlog}
    />

  </div>

)}

    </div>
  );
}
export default BlogAi;