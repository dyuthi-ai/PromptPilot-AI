import { useState } from "react";
import { sendMessage } from "../services/api";
import jsPDF from "jspdf";
import InterviewDashboard from "../components/ui/InterviewDashboard";
import ScoreBreakdown from "../components/ui/ScoreBreakdown";
import InterviewHistory from "../components/ui/InterviewHistory";
import Confetti from "react-confetti";
import FeedbackCard from "../components/ui/FeedbackCard";

import {
  FaUserTie,
  FaRocket,
  FaCopy,
  FaDownload,
  FaRedo,
  FaTrash,
} from "react-icons/fa";
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
function InterviewAi() {
const interviewTypes = [
  "HR",
  "Technical",
  "Behavioral",
  "Managerial",
  "Group Discussion",
];

const jobRoles = [
  "Software Engineer",
  "Java Developer",
  "Python Developer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "AI Engineer",
  "Data Analyst",
  "Data Scientist",
];

const companies = [
  "General",
  "Infosys",
  "TCS",
  "Cognizant",
  "Accenture",
  "Wipro",
  "Capgemini",
  "HCL",
  "Amazon",
  "Google",
  "Microsoft",
];

const experienceLevels = [
  "Fresher",
  "0-1 Years",
  "1-3 Years",
  "3-5 Years",
];

const difficultyLevels = [
  "Easy",
  "Medium",
  "Hard",
];
const recognition = SpeechRecognition
  ? new SpeechRecognition()
  : null;
const [interviewType, setInterviewType] = useState("HR");
const [jobRole, setJobRole] = useState("Software Engineer");
const [company, setCompany] = useState("General");
const [experience, setExperience] = useState("Fresher");
const [difficulty, setDifficulty] = useState("Medium");

const [loading, setLoading] = useState(false);
const [mockMode, setMockMode] = useState(false);
const [currentQuestion, setCurrentQuestion] = useState("");
const [answer, setAnswer] = useState("");
const [feedback, setFeedback] = useState("");
const [result, setResult] = useState("");
const [questionNumber, setQuestionNumber] = useState(1);
const [totalQuestions] = useState(10);
const [overallScore, setOverallScore] = useState(0);

const [badge, setBadge] = useState("Beginner");
const [communication, setCommunication] = useState(0);
const [technical, setTechnical] = useState(0);
const [confidence, setConfidence] = useState(0);
const [problemSolving, setProblemSolving] = useState(0);
const [interviewCompleted, setInterviewCompleted] = useState(false);

const [averageScore, setAverageScore] = useState(0);

const [finalBadge, setFinalBadge] = useState("");

const progress =
  (questionNumber / totalQuestions) * 100;

const [time, setTime] = useState("00:00");
const [history, setHistory] = useState([]);
const [isListening, setIsListening] = useState(false);
const [conversation, setConversation] = useState([]);
const generateInterview = async () => {
  setLoading(true);

  const prompt = `
You are an expert interviewer.

Interview Type:
${interviewType}

Job Role:
${jobRole}

Company:
${company}

Experience:
${experience}

Difficulty:
${difficulty}

Generate a complete interview preparation guide.

Include:

1. Candidate Overview

2. Required Skills

3. Top 10 Interview Questions

For every question provide:

Question:
Ideal Answer:
Tips:

4. HR Questions

5. Technical Tips

6. Salary Negotiation Tips

7. Final Interview Advice

Return the response in a clean format.
`;

  try {
    const reply = await sendMessage(prompt);
    setFeedback(reply);

const overall =
reply.match(/Overall Score:\s*(\d+)/i);

const comm =
reply.match(/Communication:\s*(\d+)/i);

const tech =
reply.match(/Technical:\s*(\d+)/i);

const conf =
reply.match(/Confidence:\s*(\d+)/i);

const problem =
reply.match(/Problem Solving:\s*(\d+)/i);

const badgeMatch =
reply.match(/Badge:\s*(.*)/i);

if(overall)
setOverallScore(Number(overall[1]));

if(comm)
setCommunication(Number(comm[1]));

if(tech)
setTechnical(Number(tech[1]));

if(conf)
setConfidence(Number(conf[1]));

if(problem)
setProblemSolving(Number(problem[1]));

if(badgeMatch)
setBadge(badgeMatch[1]);
    setResult(reply);
  } catch {
    setResult("Failed to generate interview.");
  }

  setLoading(false);
};
const copyInterview = () => {
  navigator.clipboard.writeText(result);
  alert("Copied Successfully!");
};
const clearInterview = () => {
  setResult("");
};
const downloadPDF = () => {

  const doc = new jsPDF();

  doc.setFontSize(22);

  doc.text("PromptPilot AI",20,20);

  doc.setFontSize(18);

  doc.text("Interview Performance Report",20,35);

  doc.setFontSize(12);

  doc.text(`Company : ${company}`,20,55);

  doc.text(`Role : ${jobRole}`,20,65);

  doc.text(`Interview : ${interviewType}`,20,75);

  doc.text(`Difficulty : ${difficulty}`,20,85);

  doc.text(`Average Score : ${averageScore}`,20,95);

  doc.text(`Performance : ${finalBadge}`,20,105);

  let y=120;

  history.forEach((item,index)=>{

    doc.setFontSize(14);

    doc.text(
      `Question ${index+1}`,
      20,
      y
    );

    y+=8;

    doc.setFontSize(11);

    const q =
      doc.splitTextToSize(
        item.question,
        170
      );

    doc.text(q,20,y);

    y+=q.length*6+5;

    const ans=
      doc.splitTextToSize(
        item.answer,
        170
      );

    doc.text(ans,20,y);

    y+=ans.length*6+5;

    doc.text(
      `Score : ${item.score}`,
      20,
      y
    );

    y+=15;

    if(y>260){

      doc.addPage();

      y=20;

    }

  });

  doc.save("Interview_Report.pdf");

};
const startMockInterview = async () => {

  setLoading(true);

  const prompt = `
You are a professional interviewer.

Interview Type:
${interviewType}

Company:
${company}

Job Role:
${jobRole}

Experience:
${experience}

Difficulty:
${difficulty}

Ask ONLY ONE interview question.

Do NOT give the answer.

Only return the question.
`;

  try {

    const reply = await sendMessage(prompt);
    const overall = reply.match(/Overall Score:\s*(\d+)/i);

const comm = reply.match(/Communication:\s*(\d+)/i);

const tech = reply.match(/Technical:\s*(\d+)/i);

const conf = reply.match(/Confidence:\s*(\d+)/i);

const problem = reply.match(/Problem Solving:\s*(\d+)/i);

const badgeMatch = reply.match(/Badge:\s*(.*)/i);

    setCurrentQuestion(reply);

    setMockMode(true);
    setQuestionNumber(1);

    setAnswer("");

    setFeedback("");

  }

  catch {

    alert("Unable to start mock interview.");

  }

  setLoading(false);

};
const evaluateAnswer = async () => {

  if (!answer.trim()) {

    alert("Please answer the question first.");

    return;

  }

  setLoading(true);

  const prompt = `
You are an expert interviewer.

Interview Question:
${currentQuestion}

Candidate Answer:
${answer}

Evaluate the answer.

Return ONLY in this format.

Overall Score: 82

Communication: 9

Technical: 8

Confidence: 7

Problem Solving: 8

Badge: Very Good

Strengths:
- point
- point

Weaknesses:
- point
- point

Suggestions:
- point
- point

Improved Answer:
(write improved answer)
`;

  try {

    const reply = await sendMessage(prompt);

    setFeedback(reply);
    setConversation((prev) => [
  ...prev,
  {
    question: currentQuestion,
    answer: answer,
    feedback: reply,
  },
]);
const nextLevel =
reply.match(/Recommended Next Difficulty:\s*(.*)/i);

if(nextLevel){

setDifficulty(nextLevel[1].trim());

}

    // -------------------------
    // Extract Scores
    // -------------------------

    const overall =
      reply.match(/Overall Score:\s*(\d+)/i);

    const comm =
      reply.match(/Communication:\s*(\d+)/i);

    const tech =
      reply.match(/Technical:\s*(\d+)/i);

    const conf =
      reply.match(/Confidence:\s*(\d+)/i);

    const problem =
      reply.match(/Problem Solving:\s*(\d+)/i);

    const badgeMatch =
      reply.match(/Badge:\s*(.*)/i);

    const score = overall
      ? Number(overall[1])
      : 0;

    setOverallScore(score);

    if (comm)
      setCommunication(Number(comm[1]));

    if (tech)
      setTechnical(Number(tech[1]));

    if (conf)
      setConfidence(Number(conf[1]));

    if (problem)
      setProblemSolving(Number(problem[1]));

    if (badgeMatch)
      setBadge(badgeMatch[1].trim());

    // -------------------------
    // Save Interview History
    // -------------------------

    setHistory((prev) => [
      ...prev,
      {
        question: currentQuestion,
        answer: answer,
        feedback: reply,
        score: score,
      },
    ]);

    setAnswer("");

  }

  catch {

    setFeedback("Unable to evaluate answer.");

  }

  setLoading(false);

};
const nextQuestion = async () => {

  if (questionNumber >= totalQuestions) {

    setInterviewCompleted(true);

    return;

  }

  setLoading(true);

  const historyPrompt = conversation
    .map(
      (item) => `
Question:
${item.question}

Answer:
${item.answer}
`
    )
    .join("\n");

  const prompt = `
You are a Senior Technical Interviewer.

Interview Type:
${interviewType}

Company:
${company}

Role:
${jobRole}

Experience:
${experience}

Difficulty:
${difficulty}

Previous Conversation:

${historyPrompt}

Ask ONLY the next logical interview question.

If the candidate answered well,
increase the difficulty.

If the answer was weak,
ask a follow-up question.

Return ONLY the question.
`;

  try {

    const reply = await sendMessage(prompt);

    setCurrentQuestion(reply);

    speakQuestion(reply);

    setQuestionNumber((prev) => prev + 1);

    setAnswer("");

    setFeedback("");

  }

  catch {

    alert("Unable to generate next question.");

  }

  setLoading(false);

};
const startListening = () => {

  if (!recognition) {

    alert("Speech Recognition is not supported.");

    return;

  }

  recognition.lang = "en-US";

  recognition.interimResults = false;

  recognition.continuous = false;

  setIsListening(true);

  recognition.start();

  recognition.onresult = (event) => {

    const transcript =
      event.results[0][0].transcript;

    setAnswer((prev) => prev + " " + transcript);

    setIsListening(false);

  };

  recognition.onerror = () => {

    setIsListening(false);

  };

  recognition.onend = () => {

    setIsListening(false);

  };

};
const speakQuestion = (text) => {

  if (!window.speechSynthesis) return;

  const speech = new SpeechSynthesisUtterance(text);

  speech.rate = 1;

  speech.pitch = 1;

  speech.volume = 1;

  window.speechSynthesis.cancel();

  window.speechSynthesis.speak(speech);

};
const generateSummary = async () => {

const historyText = conversation
.map(
(item)=>`

Question:
${item.question}

Answer:
${item.answer}

`
)
.join("\n");

const prompt = `
You are an HR Manager.

Based on this interview

${historyText}

Generate

Overall Performance

Strengths

Weaknesses

Hiring Recommendation

Confidence Level

Technical Skills

Communication

Final Verdict

`;
if(questionNumber>=totalQuestions){

await generateSummary();

setInterviewCompleted(true);

return;

}
const reply = await sendMessage(prompt);

setFeedback(reply);

};

 return (
  <div className="min-h-screen bg-slate-950 text-white p-8">

    <h1 className="text-5xl font-bold flex items-center gap-3">
      <FaUserTie className="text-cyan-400" />
      Interview Preparation AI
    </h1>

    <p className="text-slate-400 mt-3 mb-8 text-lg">
      Practice HR, Technical, Behavioral and Company-specific interviews with AI.
    </p>

    <div className="bg-slate-900 rounded-3xl p-8 space-y-6">

      <div className="grid md:grid-cols-2 gap-6"></div>
      <div>
  <label className="block mb-2 text-slate-300">
    Interview Type
  </label>

  <select
    value={interviewType}
    onChange={(e) => setInterviewType(e.target.value)}
    className="w-full p-4 rounded-xl bg-slate-800"
  >
    {interviewTypes.map((item) => (
      <option key={item}>{item}</option>
    ))}
  </select>
</div>
<div>
  <label className="block mb-2 text-slate-300">
    Job Role
  </label>

  <select
    value={jobRole}
    onChange={(e) => setJobRole(e.target.value)}
    className="w-full p-4 rounded-xl bg-slate-800"
  >
    {jobRoles.map((item) => (
      <option key={item}>{item}</option>
    ))}
  </select>
</div>
<div>
  <label className="block mb-2 text-slate-300">
    Company
  </label>

  <select
    value={company}
    onChange={(e) => setCompany(e.target.value)}
    className="w-full p-4 rounded-xl bg-slate-800"
  >
    {companies.map((item) => (
      <option key={item}>{item}</option>
    ))}
  </select>
</div>
<div>
  <label className="block mb-2 text-slate-300">
    Experience
  </label>

  <select
    value={experience}
    onChange={(e) => setExperience(e.target.value)}
    className="w-full p-4 rounded-xl bg-slate-800"
  >
    {experienceLevels.map((item) => (
      <option key={item}>{item}</option>
    ))}
  </select>
</div>
<div>
  <label className="block mb-2 text-slate-300">
    Difficulty
  </label>

  <select
    value={difficulty}
    onChange={(e) => setDifficulty(e.target.value)}
    className="w-full p-4 rounded-xl bg-slate-800"
  >
    {difficultyLevels.map((item) => (
      <option key={item}>{item}</option>
    ))}
  </select>
</div>
</div>
<button
  onClick={generateInterview}
  disabled={loading}
  className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-600 py-4 rounded-xl font-bold text-lg hover:scale-105 transition"
>
  <FaRocket className="inline mr-2" />

  {loading
    ? "Generating Interview..."
    : "Generate Interview Questions"}
</button>
<InterviewDashboard
overallScore={overallScore}
badge={badge}
question={questionNumber}
totalQuestions={totalQuestions}
time={time}
/>
<ScoreBreakdown

communication={communication}

technical={technical}

confidence={confidence}

problemSolving={problemSolving}

/>
{interviewCompleted && <Confetti />}
<InterviewHistory history={history} />
<button
  onClick={startMockInterview}
  className="w-full mt-4 bg-green-600 hover:bg-green-700 py-4 rounded-xl font-bold"
>
  🎤 Start Mock Interview
</button>
{loading && (
  <div className="mt-5 text-cyan-400 animate-pulse">
    AI is preparing your interview...
  </div>
)}
<div className="mt-8">

<div className="flex justify-between mb-2">

<span>

Question {questionNumber}/{totalQuestions}

</span>

<span>

{Math.round(progress)}%

</span>

</div>

<div className="w-full bg-slate-700 rounded-full h-4">

<div
className="bg-gradient-to-r from-cyan-500 to-blue-600 h-4 rounded-full transition-all duration-500"
style={{
width:`${progress}%`
}}
/>

</div>

</div>
{mockMode && (

<div className="mt-10 bg-slate-900 rounded-3xl p-8 border border-cyan-500/20">

<h2 className="text-2xl font-bold text-cyan-400 mb-6">
🎤 Mock Interview
</h2>
<div className="flex justify-between items-center mb-6">

<h3 className="text-xl font-bold text-cyan-400">
Question {questionNumber} / {totalQuestions}
</h3>

<div className="text-green-400">
Live Interview
</div>

</div>
<p className="text-lg text-slate-200 mb-6 whitespace-pre-wrap">
{currentQuestion}
</p>

<textarea
value={answer}
onChange={(e)=>setAnswer(e.target.value)}
placeholder="Type your answer here..."
rows={8}
className="w-full bg-slate-800 rounded-xl p-4 outline-none"
/>
<div className="flex gap-4 mt-4">

  <button
    onClick={startListening}
    className="bg-cyan-600 hover:bg-cyan-700 px-6 py-3 rounded-xl font-bold"
  >
    {isListening ? "🎙 Listening..." : "🎤 Speak Answer"}
  </button>

  <button
    onClick={() => speakQuestion(currentQuestion)}
    className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-bold"
  >
    🔊 Read Question
  </button>

</div>

<button
onClick={evaluateAnswer}
disabled={loading}
className="mt-6 w-full bg-cyan-600 hover:bg-cyan-700 py-3 rounded-xl font-bold"
>
{loading ? "Evaluating..." : "Evaluate My Answer"}
</button>

</div>

)}
{feedback && (

<div className="mt-8 bg-slate-900 rounded-3xl border border-green-500/20 overflow-hidden">

<div className="bg-green-600 p-4">

<h2 className="text-2xl font-bold">
AI Feedback
</h2>

</div>
{feedback && (

<FeedbackCard
    response={feedback}
    onImprove={setFeedback}
/>

)}

<div className="p-6 whitespace-pre-wrap leading-8 text-slate-200">

{feedback}
{questionNumber < totalQuestions && (

<button
onClick={nextQuestion}
className="mt-8 w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-bold"
>

Next Question →

</button>

)}

</div>

</div>

)}
{interviewCompleted && (

<div className="mt-10 bg-gradient-to-br from-green-900 to-slate-900 rounded-3xl p-8 border border-green-500">

<h2 className="text-4xl font-bold text-center mb-8">

🏆 Interview Completed

</h2>

<div className="grid md:grid-cols-3 gap-6">

<div className="bg-slate-800 rounded-2xl p-6 text-center">

<h3 className="text-slate-400">

Average Score

</h3>

<p className="text-5xl font-bold text-cyan-400">

{averageScore}/100

</p>

</div>

<div className="bg-slate-800 rounded-2xl p-6 text-center">

<h3 className="text-slate-400">

Questions

</h3>

<p className="text-5xl font-bold text-green-400">

{history.length}

</p>

</div>

<div className="bg-slate-800 rounded-2xl p-6 text-center">

<h3 className="text-slate-400">

Performance

</h3>

<p className="text-3xl">

{finalBadge}

</p>

</div>

</div>

</div>

)}
{result && (

<div className="mt-10">

  {/* Action Buttons */}

  <div className="flex flex-wrap justify-end gap-4 mb-6">

    <button
      onClick={copyInterview}
      className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-xl"
    >
      <FaCopy />
      Copy
    </button>

    <button
      onClick={generateInterview}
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
      onClick={clearInterview}
      className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-xl"
    >
      <FaTrash />
      Clear
    </button>

  </div>

  {/* Result Card */}

  <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl border border-cyan-500/20 shadow-2xl overflow-hidden">

    <div className="flex justify-between items-center px-8 py-5 border-b border-slate-700">

      <div>

        <h2 className="text-2xl font-bold text-cyan-400">
          AI Generated Interview
        </h2>

        <p className="text-slate-400 text-sm">
          Created by PromptPilot AI
        </p>

      </div>

      <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm font-semibold">
        Ready
      </span>

    </div>

    <div className="p-8 whitespace-pre-wrap leading-8 text-slate-200 max-h-[70vh] overflow-auto">
      {result}
    </div>

  </div>

</div>

)}
    </div>
);
}


export default InterviewAi;