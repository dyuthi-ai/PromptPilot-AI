import {
  FaMoneyBillWave,
  FaChartLine,
  FaBullseye,
  FaShieldAlt,
} from "react-icons/fa";

function DashboardCards({
  investment,
  profit,
  score,
  risk,
}) {
  const cards = [
    {
      icon: <FaMoneyBillWave size={28} />,
      title: "Investment",
      value: investment || "--",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: <FaChartLine size={28} />,
      title: "Monthly Profit",
      value: profit || "--",
      color: "from-blue-500 to-cyan-600",
    },
    {
      icon: <FaBullseye size={28} />,
      title: "Success Score",
      value: score || "--",
      color: "from-yellow-500 to-orange-600",
    },
    {
      icon: <FaShieldAlt size={28} />,
      title: "Risk Level",
      value: risk || "--",
      color: "from-red-500 to-pink-600",
    },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-5 my-8">

      {cards.map((card, index) => (

        <div
          key={index}
          className={`bg-gradient-to-r ${card.color}
          rounded-3xl p-6 shadow-xl
          hover:scale-105 transition duration-300`}
        >

          <div className="mb-4">

            {card.icon}

          </div>

          <h3 className="text-sm text-white/80">

            {card.title}

          </h3>

          <p className="text-2xl font-bold mt-2">

            {card.value}

          </p>

        </div>

      ))}

    </div>
  );
}

export default DashboardCards;