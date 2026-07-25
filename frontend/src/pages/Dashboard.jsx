import { useNavigate } from "react-router-dom";
import {
  FaComments,
  FaFileAlt,
  FaEnvelope,
  FaPenNib,
  FaLightbulb,
  FaUserTie,
  FaBook,
} from "react-icons/fa";

import ToolCard from "../components/ui/ToolCard";
import FloatingOrb from "../components/effects/FloatingOrb";
import StatsCard from "../components/ui/StatsCard";
import toast from "react-hot-toast";

const tools = [
  { title: "AI Chat", icon: <FaComments />, path: "/chat" },
  { title: "Resume AI", icon: <FaFileAlt />, path: "/resume" },
  { title: "Email Generator", icon: <FaEnvelope />, path: "/email" },
  { title: "Blog Writer", icon: <FaPenNib />, path: "/blog" },
  { title: "Business Ideas", icon: <FaLightbulb />, path: "/business" },
  { title: "Interview Prep", icon: <FaUserTie />, path: "/interview" },
  { title: "Prompt Optimizer", icon: <FaBook />, path: "/optimizer" },
  { title: "Prompt Library", icon: <FaBook />, path: "/library" },
];

function Dashboard() {
  const navigate = useNavigate();

  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white px-8 py-10">

      <FloatingOrb />

      {/* Header */}
      <div className="mb-12 flex justify-between items-center">

        <div>
          <h1 className="text-5xl font-extrabold">
            PromptPilot AI
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            Build better prompts. Create better AI.
          </p>

          <p className="text-cyan-400 mt-4 text-lg">
            👋 Welcome, <span className="font-semibold">{user}</span>
          </p>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 transition px-6 py-3 rounded-xl font-semibold shadow-lg"
        >
          Logout
        </button>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <StatsCard
          title="AI Tools"
          value="8"
          color="text-cyan-400"
        />

        <StatsCard
          title="Prompt Templates"
          value="25+"
          color="text-purple-400"
        />

        <StatsCard
          title="Models Connected"
          value="Gemini"
          color="text-emerald-400"
        />

      </div>

      {/* AI Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {tools.map((tool) => (
          <ToolCard
            key={tool.title}
            title={tool.title}
            icon={tool.icon}
            path={tool.path}
            description="Open this AI tool"
          />
        ))}

      </div>

    </div>
  );
}

export default Dashboard;