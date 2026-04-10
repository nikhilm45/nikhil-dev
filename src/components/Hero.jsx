import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ParticlesBg from "./ParticlesBg";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function Hero({ setMode, setFade, mode }) {
  const fullText = "Hello, I'm Nikhilkumar";
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;

    const interval = setInterval(() => {
      setText((prev) => {
        if (i >= fullText.length) {
          clearInterval(interval);
          return prev;
        }
        const newText = fullText.substring(0, i + 1);
        i++;
        return newText;
      });
    }, 80);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="h-screen relative flex items-center justify-center bg-black text-white overflow-hidden">
      <ParticlesBg />
      <div className="absolute top-6 right-6 flex flex-col items-center gap-1 text-center">
        <button
          onClick={() => {
            ScrollTrigger.getAll().forEach((t) => t.kill());

            setTimeout(() => {
              window.scrollTo(0, 0);
              setMode(null);
            }, 50);
          }}
          className="text-sm border px-3 py-1 rounded-lg hover:bg-white hover:text-black transition"
        >
          Switch Mode
        </button>
        <div className="text-xs text-green-400 capitalize">{mode} mode</div>
      </div>
      <div className="relative z-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">
          {text}
          <span className="animate-pulse text-white">|</span>
        </h1>

        <p className="mt-6 text-xl text-gray-400 transition-all duration-700 hover:text-white">
          Full Stack Developer
        </p>

        {mode === "recruiter" && (
          <div className="mt-4 flex items-center justify-center gap-2 text-green-400 text-sm sm:text-base">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            <span>Open to Full Stack roles</span>
          </div>
        )}
        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          {mode === "recruiter" && (
            <a
              href="/resume.pdf"
              target="_blank"
              className="px-6 py-3 border border-white rounded-xl hover:bg-white hover:text-black transition rounded-xl transition transform hover:scale-105 hover:shadow-lg active:scale-95"
            >
              View Resume
            </a>
          )}

          <a
            href="#contact"
            className="px-6 py-3 border border-white rounded-xl hover:bg-white hover:text-black transition"
          >
            Contact Me
          </a>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center"
      ></motion.div>
      <div className="absolute bottom-10 flex flex-col items-center text-gray-400 animate-bounce">
        <span className="text-sm">Scroll</span>
        <div className="w-1 h-6 bg-gray-400 mt-2 rounded-full"></div>
      </div>
    </section>
  );
}

export default Hero;
