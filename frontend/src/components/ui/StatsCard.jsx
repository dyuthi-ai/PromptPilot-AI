import { motion } from "framer-motion";

function StatsCard({ title, value, color }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="rounded-2xl bg-slate-900 border border-slate-800 p-6"
    >
      <h3 className="text-slate-400 text-sm">{title}</h3>

      <p className={`text-3xl font-bold mt-2 ${color}`}>
        {value}
      </p>
    </motion.div>
  );
}

export default StatsCard;