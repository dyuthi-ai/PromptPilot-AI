import { useState } from "react";
import { sendMessage } from "../services/api";
import jsPDF from "jspdf";
import DashboardCards from "../components/ui/DashboardCards";
import SWOTCards from "../components/ui/SWOTCards";
import CompetitorTable from "../components/ui/CompetitorTable";
import RoadmapTimeline from "../components/ui/RoadmapTimeline";
import InvestorPitch from "../components/ui/InvestorPitch";
import {
  FaCopy,
  FaDownload,
  FaRedo,
  FaTrash,
  FaBriefcase,
  FaMoneyBillWave,
  FaMapMarkerAlt,
  FaUsers,
  FaRocket,
} from "react-icons/fa";
import toast from "react-hot-toast";
import FeedbackCard from "../components/ui/FeedbackCard";
function BusinessAi() {
    const promptOptions = [
{
id:0,
name:"Startup Mentor",
description:"Perfect for startups and MVPs.",
prompt:`
You are a startup mentor.

Focus on:
• MVP
• Lean startup
• Funding
• Growth
• Customer validation
`
},

{
id:1,
name:"Investor Ready",
description:"Generate an investor-focused business plan.",
prompt:`
You are a venture capitalist.

Create an investor-ready business plan.

Focus on:

• ROI
• Scalability
• Revenue
• Risks
• Funding
`
},

{
id:2,
name:"Market Research",
description:"Deep competitor and market analysis.",
prompt:`
You are a business analyst.

Focus on:

• Competitor Analysis

• SWOT

• Customer Pain Points

• Market Gap

• Future Trends
`
}
];
const quickPrompts = [

{
label:"💰 Low Budget",
value:"Create a business that requires minimum investment."
},

{
label:"🚀 Fast Growth",
value:"Focus on rapid business growth and scalability."
},

{
label:"🌍 Eco Friendly",
value:"Include sustainable and eco-friendly business practices."
},

{
label:"🤖 AI Powered",
value:"Integrate AI into the business model."
},

{
label:"📱 Online Business",
value:"Create an online-first business."
},

{
label:"📈 Marketing Focus",
value:"Provide a detailed marketing strategy."
},

{
label:"💸 High Profit",
value:"Focus on maximizing profits."
},

{
label:"🌎 Global Expansion",
value:"Include future international expansion."
},

{
label:"🎯 Students",
value:"Make the business suitable for students."
},

{
label:"🏆 Premium Brand",
value:"Position the business as a premium brand."

}

]; 
const [idea, setIdea] = useState("");
const [budget, setBudget] =useState("");
const [location, setLocation] = useState("");
const [audience, setAudience] = useState("");

const [businessType, setBusinessType] = useState("Startup");
const [timeline, setTimeline] = useState("3 Months");

const [result, setResult] = useState("");
const [loading, setLoading] = useState(false);
const [investment, setInvestment] = useState("");
const [profit, setProfit] = useState("");
const [score, setScore] = useState("");
const [risk, setRisk] = useState("");
const [strengths, setStrengths] = useState([]);
const [weaknesses, setWeaknesses] = useState([]);
const [opportunities, setOpportunities] = useState([]);
const [threats, setThreats] = useState([]);
const [competitors, setCompetitors] = useState([]);
const [roadmap, setRoadmap] = useState([]);
const [pitch, setPitch] = useState("");
const [customPrompt, setCustomPrompt] = useState("");
const [generatedPrompt, setGeneratedPrompt] = useState("");
const [showPrompt, setShowPrompt] = useState(false);
const [selectedPrompt, setSelectedPrompt] = useState(promptOptions[0]);
const generateBusinessPlan = async () => {

  if (!idea.trim()) {
    toast.error("Please enter a business idea.");
    return;
  }

  setLoading(true);

  const prompt = `
${selectedPrompt.prompt}

${customPrompt}

Business Idea:
${idea}

Budget:
${budget}

Location:
${location}

Target Audience:
${audience}

Business Type:
${businessType}

Timeline:
${timeline}

Generate a complete business plan.

Return ONLY in the following format.

Investment:
<Estimated investment>

Estimated Monthly Profit:
<Value>

Business Success Score:
<0-100%>

Risk Level:
<Low / Medium / High>

Strengths:
- Point 1
- Point 2
- Point 3

Weaknesses:
- Point 1
- Point 2
- Point 3

Opportunities:
- Point 1
- Point 2
- Point 3

Threats:
- Point 1
- Point 2
- Point 3

Investor Pitch:
<Write a convincing elevator pitch>

Business Plan:
<Write the complete business plan>
`;

  setGeneratedPrompt(prompt);

  try {

    const reply = await sendMessage(prompt);

    // Save full reply
    setResult(reply);

    // ---------- Extract Sections ----------

    const investmentMatch = reply.match(
      /Investment:\s*([\s\S]*?)Estimated Monthly Profit:/i
    );

    const profitMatch = reply.match(
      /Estimated Monthly Profit:\s*([\s\S]*?)Business Success Score:/i
    );

    const scoreMatch = reply.match(
      /Business Success Score:\s*([\s\S]*?)Risk Level:/i
    );

    const riskMatch = reply.match(
      /Risk Level:\s*([\s\S]*?)Strengths:/i
    );

    const strengthMatch = reply.match(
      /Strengths:\s*([\s\S]*?)Weaknesses:/i
    );

    const weaknessMatch = reply.match(
      /Weaknesses:\s*([\s\S]*?)Opportunities:/i
    );

    const opportunityMatch = reply.match(
      /Opportunities:\s*([\s\S]*?)Threats:/i
    );

    const threatMatch = reply.match(
      /Threats:\s*([\s\S]*?)Investor Pitch:/i
    );

    const pitchMatch = reply.match(
      /Investor Pitch:\s*([\s\S]*?)Business Plan:/i
    );

    const planMatch = reply.match(
      /Business Plan:\s*([\s\S]*)/i
    );

    // ---------- Set Dashboard ----------

    setInvestment(
      investmentMatch
        ? investmentMatch[1].trim()
        : ""
    );

    setProfit(
      profitMatch
        ? profitMatch[1].trim()
        : ""
    );

    setScore(
      scoreMatch
        ? scoreMatch[1].trim()
        : ""
    );

    setRisk(
      riskMatch
        ? riskMatch[1].trim()
        : ""
    );

    // ---------- SWOT ----------

    setStrengths(
      strengthMatch
        ? strengthMatch[1]
            .trim()
            .split("\n")
            .map(item => item.replace("-", "").trim())
        : []
    );

    setWeaknesses(
      weaknessMatch
        ? weaknessMatch[1]
            .trim()
            .split("\n")
            .map(item => item.replace("-", "").trim())
        : []
    );

    setOpportunities(
      opportunityMatch
        ? opportunityMatch[1]
            .trim()
            .split("\n")
            .map(item => item.replace("-", "").trim())
        : []
    );

    setThreats(
      threatMatch
        ? threatMatch[1]
            .trim()
            .split("\n")
            .map(item => item.replace("-", "").trim())
        : []
    );

    // ---------- Investor Pitch ----------

    setPitch(
      pitchMatch
        ? pitchMatch[1].trim()
        : ""
    );

    // ---------- Business Plan ----------

    setResult(
      planMatch
        ? planMatch[1].trim()
        : reply
    );

    toast.success("Business Plan Generated!");

  }

  catch (error) {

    console.error(error);

    toast.error("Failed to generate business plan.");

  }

  finally {

    setLoading(false);

  }

};
const copyPlan = () => {

  navigator.clipboard.writeText(result);

  toast.success("Business Plan Copied!");

};
const clearAll = () => {

  setIdea("");

  setBudget("");

  setLocation("");

  setAudience("");

  setBusinessType("Startup");

  setTimeline("3 Months");

  setResult("");

};
const downloadPDF = () => {

  const doc = new jsPDF();

  doc.setFontSize(18);

  doc.text("PromptPilot AI Business Plan",20,20);

  doc.setFontSize(12);

  const lines = doc.splitTextToSize(result,170);

  doc.text(lines,20,35);

  doc.save("BusinessPlan.pdf");

};
return (
  <div className="min-h-screen bg-slate-950 text-white p-8">

    <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
      <FaBriefcase className="text-cyan-400" />
      Business AI
    </h1>

    <p className="text-slate-400 mb-8">
      Generate complete AI-powered business plans in seconds.
    </p>
    {/* Prompt Style */}

<div className="mb-8">

  <h2 className="text-xl font-bold text-cyan-400 mb-4">
    Choose Business Strategy
  </h2>

  <div className="grid md:grid-cols-3 gap-5">

    {promptOptions.map((option) => (

      <div
        key={option.id}
        onClick={() => setSelectedPrompt(option)}
        className={`cursor-pointer rounded-2xl p-6 border transition-all duration-300

        ${
          selectedPrompt.id === option.id
            ? "border-cyan-400 bg-cyan-500/20 scale-105"
            : "border-slate-700 bg-slate-900 hover:border-cyan-500 hover:scale-105"
        }`}

      >

        <h3 className="text-lg font-bold">
          {option.name}
        </h3>

        <p className="text-slate-400 mt-2">
          {option.description}
        </p>

      </div>

    ))}

  </div>

</div>

    <div className="bg-slate-900 rounded-3xl p-8 space-y-6">

      {/* Business Idea */}

      <div>

        <label className="text-slate-300 mb-2 block">
          Business Idea
        </label>

        <input
          type="text"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          placeholder="Example: AI Fitness App"
          className="w-full p-4 rounded-xl bg-slate-800 outline-none"
        />

      </div>

      {/* Budget + Location */}

      <div className="grid md:grid-cols-2 gap-5">

        <div>

          <label className="text-slate-300 mb-2 flex items-center gap-2">
            <FaMoneyBillWave />
            Budget
          </label>

          <input
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="₹5 Lakhs"
            className="w-full p-4 rounded-xl bg-slate-800 outline-none"
          />

        </div>

        <div>

          <label className="text-slate-300 mb-2 flex items-center gap-2">
            <FaMapMarkerAlt />
            Location
          </label>

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Chennai"
            className="w-full p-4 rounded-xl bg-slate-800 outline-none"
          />

        </div>

      </div>

      {/* Audience */}

      <div>

        <label className="text-slate-300 mb-2 flex items-center gap-2">
          <FaUsers />
          Target Audience
        </label>

        <input
          type="text"
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          placeholder="Students, Professionals..."
          className="w-full p-4 rounded-xl bg-slate-800 outline-none"
        />

      </div>

      {/* Dropdowns */}

      <div className="grid md:grid-cols-2 gap-5">

        <select
          value={businessType}
          onChange={(e) => setBusinessType(e.target.value)}
          className="p-4 rounded-xl bg-slate-800"
        >
          <option>Startup</option>
          <option>Restaurant</option>
          <option>E-Commerce</option>
          <option>Fitness</option>
          <option>Education</option>
          <option>Retail</option>
          <option>Technology</option>
          <option>Service</option>
        </select>

        <select
          value={timeline}
          onChange={(e) => setTimeline(e.target.value)}
          className="p-4 rounded-xl bg-slate-800"
        >
          <option>1 Month</option>
          <option>3 Months</option>
          <option>6 Months</option>
          <option>1 Year</option>
        </select>

      </div>

      {/* Generate */}

      <button
        onClick={generateBusinessPlan}
        disabled={loading}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 py-4 rounded-xl font-bold text-lg hover:scale-[1.02] transition disabled:opacity-50 flex items-center justify-center gap-3"
      >
        <FaRocket />

        {loading
          ? "Generating Business Plan..."
          : "Generate Business Plan"}
      </button>

      {loading && (

        <div className="text-cyan-400 animate-pulse">
          PromptPilot AI is preparing your business strategy...
        </div>

      )}
      <DashboardCards
  investment={investment}
  profit={profit}
  score={score}
  risk={risk}
/>
{result && (

<SWOTCards
  strengths={strengths}
  weaknesses={weaknesses}
  opportunities={opportunities}
  threats={threats}
/>



)}
{result && (

<CompetitorTable
  competitors={competitors}
/>

)}
{result && (

<RoadmapTimeline
  roadmap={roadmap}
/>


)}
{result && (

<InvestorPitch
    pitch={pitch}
/>

)}
            {result && (

        <div className="mt-8">

          {/* Action Buttons */}

          <div className="flex flex-wrap justify-end gap-4 mb-6">

            <button
              onClick={copyPlan}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-xl"
            >
              <FaCopy />
              Copy
            </button>

            <button
              onClick={generateBusinessPlan}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-xl"
            >
              <FaRedo />
              Regenerate
            </button>

            <button
              onClick={downloadPDF}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-5 py-2 rounded-xl"
            >
              <FaDownload />
              Download PDF
            </button>

            <button
              onClick={clearAll}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl"
            >
              <FaTrash />
              Clear
            </button>

          </div>

          {/* Result Card */}

         

        </div>

      )}
      {result && (

<div className="mt-8">

    {/* Action Buttons */}

    ...

    {/* Result Card */}

    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl border border-cyan-500/20 shadow-2xl overflow-hidden">

        <div className="flex justify-between items-center px-8 py-5 border-b border-slate-700">

            <div>

                <h2 className="text-2xl font-bold text-cyan-400">
                    AI Generated Business Plan
                </h2>

                <p className="text-slate-400 text-sm">
                    Created by PromptPilot AI
                </p>

            </div>

            <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">
                Ready
            </span>

        </div>

        <div className="p-8 whitespace-pre-wrap leading-8 text-slate-200">
            {result}
        </div>

    </div>

    {/* 👇 Add this */}

    <FeedbackCard
        response={result}
        onImprove={setResult}
    />

</div>

)}

    </div>

  </div>
);
}

export default BusinessAi;