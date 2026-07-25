import { motion } from "framer-motion";
import { FaBrain } from "react-icons/fa";

function FloatingOrb() {
  return (
    <div className="flex justify-center items-center py-12">

      <motion.div
        animate={{
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
        className="
        relative
        w-48
        h-48
        rounded-full
        bg-gradient-to-br
        from-cyan-400
        via-blue-500
        to-purple-600
        flex
        items-center
        justify-center
        shadow-[0_0_80px_rgba(34,211,238,0.45)]
        "
      >

        <FaBrain className="text-white text-6xl"/>

        <div
          className="
          absolute
          inset-0
          rounded-full
          border
          border-cyan-300/30
          animate-ping
          "
        />

      </motion.div>

    </div>
  );
}

export default FloatingOrb;