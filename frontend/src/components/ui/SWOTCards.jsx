import {
  FaArrowUp,
  FaArrowDown,
  FaLightbulb,
  FaExclamationTriangle,
} from "react-icons/fa";

function SWOTCards({
  strengths,
  weaknesses,
  opportunities,
  threats,
}) {
  const cards = [
    {
      title: "Strengths",
      icon: <FaArrowUp size={24} />,
      color: "bg-green-600",
      items: strengths,
    },
    {
      title: "Weaknesses",
      icon: <FaArrowDown size={24} />,
      color: "bg-red-600",
      items: weaknesses,
    },
    {
      title: "Opportunities",
      icon: <FaLightbulb size={24} />,
      color: "bg-yellow-500",
      items: opportunities,
    },
    {
      title: "Threats",
      icon: <FaExclamationTriangle size={24} />,
      color: "bg-orange-600",
      items: threats,
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-8">

      {cards.map((card, index) => (

        <div
          key={index}
          className="bg-slate-900 rounded-3xl shadow-xl overflow-hidden"
        >

          <div
            className={`${card.color} px-6 py-4 flex items-center gap-3`}
          >
            {card.icon}

            <h2 className="font-bold text-xl">

              {card.title}

            </h2>

          </div>

          <div className="p-6">

            {card.items.length === 0 ? (

              <p className="text-slate-400">

                No data

              </p>

            ) : (

              <ul className="space-y-3">

                {card.items.map((item, i) => (

                  <li
                    key={i}
                    className="bg-slate-800 rounded-xl px-4 py-3"
                  >
                    • {item}
                  </li>

                ))}

              </ul>

            )}

          </div>

        </div>

      ))}

    </div>
  );
}

export default SWOTCards;