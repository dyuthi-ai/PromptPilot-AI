import {
  FaChartLine,
  FaStar,
  FaClock,
  FaTasks,
} from "react-icons/fa";

function InterviewDashboard({
  overallScore,
  badge,
  question,
  totalQuestions,
  time,
}) {
  const progress = (question / totalQuestions) * 100;

  return (
    <div className="grid md:grid-cols-4 gap-6 mt-8">

      <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
        <FaChartLine className="text-cyan-400 text-3xl mb-3" />
        <p className="text-slate-400">Overall Score</p>
        <h2 className="text-4xl font-bold">
          {overallScore}/100
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
        <FaStar className="text-yellow-400 text-3xl mb-3" />
        <p className="text-slate-400">Performance</p>
        <h2 className="text-2xl font-bold">
          {badge}
        </h2>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
        <FaTasks className="text-green-400 text-3xl mb-3" />

        <p className="text-slate-400 mb-3">
          Progress
        </p>

        <div className="w-full bg-slate-700 rounded-full h-3">

          <div
            className="bg-cyan-500 h-3 rounded-full"
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

        <p className="mt-3">
          {question}/{totalQuestions}
        </p>

      </div>

      <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">

        <FaClock className="text-red-400 text-3xl mb-3" />

        <p className="text-slate-400">
          Timer
        </p>

        <h2 className="text-3xl font-bold">
          {time}
        </h2>

      </div>

    </div>
  );
}

export default InterviewDashboard;