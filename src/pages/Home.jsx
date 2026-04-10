import { useState, useEffect } from "react";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Terminal from "../components/Terminal";
import SkillsDepthFlow from "../components/SkillsDepthFlow";

function Home() {
  const [mode, setMode] = useState(null);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [mode]);

  return (
    <div className="min-h-screen">
      <div
        className={`h-screen bg-black text-white flex flex-col items-center justify-center text-center px-4 transition-opacity duration-500 ${mode ? "opacity-0 pointer-events-none absolute inset-0" : "opacity-100"}`}
      >
        <h1 className="text-3xl sm:text-5xl font-bold mb-10">
          How do you want to explore?
        </h1>

        <div className="flex gap-6">
          <button
            onClick={() => {
              setFade(false);
              setTimeout(() => {
                setMode("recruiter");
                setFade(true);
              }, 300);
            }}
            className="px-8 py-4 border border-white rounded-xl hover:bg-white hover:text-black transition"
          >
            Recruiter
          </button>

          <button
            onClick={() => {
              setFade(false);
              setTimeout(() => {
                setMode("developer");
                setFade(true);
              }, 300);
            }}
            className="px-8 py-4 border border-green-400 text-green-400 rounded-xl hover:bg-green-400 hover:text-black transition"
          >
            Developer
          </button>
        </div>
      </div>

      <div
        className={`transition-opacity duration-500 ease-in-out ${fade ? "opacity-100" : "opacity-0"}`}
      >
        {mode === "recruiter" && (
          <>
            <Hero setMode={setMode} setFade={setFade} mode={mode} />
            <Journey mode={mode} />
            <SkillsDepthFlow />
            <Projects />
            <Contact />
          </>
        )}

        {mode === "developer" && (
          <>
            <Hero setMode={setMode} setFade={setFade} mode={mode} />
            <Journey mode={mode} />
            <SkillsDepthFlow />
            <Terminal />
            <Projects />
            <Contact />
          </>
        )}
      </div>
    </div>
  );
}

export default Home;
