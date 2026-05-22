import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import SpaceBackground from "../components1/SpaceBackground";

function Landing() {

  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden text-white">

      <SpaceBackground />

      <div className="relative z-10 flex flex-col justify-center items-center min-h-screen text-center px-6">

        <motion.h1
          initial={{
            opacity: 0,
            scale: 0.6
          }}

          animate={{
            opacity: 1,
            scale: 1
          }}

          transition={{
            duration: 1
          }}

          className="hero-text text-7xl md:text-[120px] font-extrabold tracking-tight cursor-pointer"
        >
          AI Mock
          <span className="text-purple-500">
            {" "}Interview
          </span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0
          }}

          animate={{
            opacity: 1
          }}

          transition={{
            delay: 0.5
          }}

          className="text-gray-300 text-2xl mt-8 max-w-3xl leading-10"
        >
          Experience futuristic AI-powered mock interviews
          with real-time analytics, ATS scoring,
          and intelligent voice interaction.
        </motion.p>

        <motion.button

          whileHover={{
            scale: 1.08,
            boxShadow:
              "0px 0px 60px rgba(168,85,247,0.8)"
          }}

          whileTap={{
            scale: 0.95
          }}

          onClick={() => navigate("/form")}

          className="ai-button mt-12"
        >
          ↘ START INTERVIEW
        </motion.button>

      </div>
    </div>
  );
}

export default Landing;