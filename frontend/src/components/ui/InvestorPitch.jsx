import {
  FaMicrophone,
  FaLightbulb,
  FaChartLine,
  FaDollarSign,
  FaBullseye,
  FaRocket,
} from "react-icons/fa";

function InvestorPitch({ pitch }) {
  if (!pitch) return null;

  return (
    <div className="mt-10 bg-slate-900 rounded-3xl shadow-xl overflow-hidden">

      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6">

        <h2 className="text-3xl font-bold flex items-center gap-3">
          <FaMicrophone />
          Investor Pitch
        </h2>

        <p className="text-white/80 mt-2">
          AI Generated Startup Pitch
        </p>

      </div>

      <div className="p-8 whitespace-pre-wrap leading-8">

        {pitch}

      </div>

    </div>
  );
}

export default InvestorPitch;