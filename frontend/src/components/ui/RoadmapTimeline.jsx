import {
  FaRocket,
  FaPalette,
  FaBullhorn,
  FaFlagCheckered,
} from "react-icons/fa";

function RoadmapTimeline({ roadmap }) {
  if (roadmap.length === 0) return null;

  const icons = [
    <FaRocket size={22} />,
    <FaPalette size={22} />,
    <FaBullhorn size={22} />,
    <FaFlagCheckered size={22} />,
  ];

  return (
    <div className="mt-10">

      <h2 className="text-3xl font-bold text-cyan-400 mb-8">
        📅 30-Day Launch Roadmap
      </h2>

      <div className="space-y-8">

        {roadmap.map((week, index) => (

          <div
            key={index}
            className="flex gap-5 items-start"
          >

            <div className="bg-cyan-500 rounded-full p-4">

              {icons[index % icons.length]}

            </div>

            <div className="flex-1 bg-slate-900 rounded-3xl p-6 shadow-xl">

              <h3 className="text-2xl font-bold mb-4">

                {week.week}

              </h3>

              <ul className="space-y-3">

                {week.tasks.map((task, i) => (

                  <li
                    key={i}
                    className="bg-slate-800 rounded-xl px-4 py-3"
                  >
                    ✅ {task}
                  </li>

                ))}

              </ul>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RoadmapTimeline;