import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function ToolCard({ title, icon, description, path }) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.98,
      }}
      transition={{ duration: 0.25 }}
    >
      <Link
        to={path}
        className="
          relative
          block
          overflow-hidden
          rounded-3xl
          border
          border-slate-800
          bg-white/5
          backdrop-blur-xl
          p-7
          h-64
          transition-all
          duration-300
          hover:border-cyan-400
          hover:shadow-[0_0_40px_rgba(34,211,238,0.25)]
        "
      >
        <div className="text-5xl text-cyan-400 mb-5">
          {icon}
        </div>

        <h2 className="text-2xl font-bold text-white">
          {title}
        </h2>

        <p className="mt-3 text-slate-400">
          {description}
        </p>

        <div
          className="
          absolute
          -bottom-16
          -right-16
          w-40
          h-40
          rounded-full
          bg-cyan-500/10
          blur-3xl
          "
        />
      </Link>
    </motion.div>
  );
}

export default ToolCard;