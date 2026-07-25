import {
  FaQuestionCircle,
  FaChartLine,
  FaClock,
  FaStar,
} from "react-icons/fa";

function InterviewStats({
  questions,
  difficulty,
  duration,
  rating,
}) {
  return (
    <div className="grid md:grid-cols-4 gap-5 mt-8">

      <div className="bg-slate-900 rounded-2xl p-6 text-center">
        <FaQuestionCircle className="text-cyan-400 text-3xl mx-auto mb-3" />
        <h3 className="text-3xl font-bold">{questions}</h3>
        <p className="text-slate-400">Questions</p>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 text-center">
        <FaChartLine className="text-green-400 text-3xl mx-auto mb-3" />
        <h3 className="text-3xl font-bold">{difficulty}</h3>
        <p className="text-slate-400">Difficulty</p>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 text-center">
        <FaClock className="text-yellow-400 text-3xl mx-auto mb-3" />
        <h3 className="text-3xl font-bold">{duration}</h3>
        <p className="text-slate-400">Duration</p>
      </div>

      <div className="bg-slate-900 rounded-2xl p-6 text-center">
        <FaStar className="text-orange-400 text-3xl mx-auto mb-3" />
        <h3 className="text-3xl font-bold">{rating}</h3>
        <p className="text-slate-400">Readiness</p>
      </div>

    </div>
  );
}

export default InterviewStats;