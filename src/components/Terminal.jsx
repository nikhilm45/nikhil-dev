import { useEffect, useRef, useState } from "react";
import ParticlesBg from "./ParticlesBg";

const commands = [
  "> whoami",
  "Nikhilkumar Marathe - Full Stack Developer",
  "",
  "> skills",
  "Java, Spring Boot, React, Angular, Microservices, AWS, JavaScript, Typescript, Jenkins",
  "",
  "> experience",
  "4.5+ years building scalable systems",
  "",
  "> projects",
  "Scroll down to explore 🚀",
];

function Terminal() {
  const sectionRef = useRef();

  const [isVisible, setIsVisible] = useState(false);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [currentLine, setCurrentLine] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [isTypingDone, setIsTypingDone] = useState(false);
  const availableCommands = [
    "help",
    "skills",
    "experience",
    "projects",
    "contact",
    "clear",
  ];
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.5 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    if (lineIndex >= commands.length) {
      setIsTypingDone(true);
      return;
    }

    const current = commands[lineIndex];

    const timeout = setTimeout(() => {
      if (charIndex < current.length) {
        setCurrentLine((prev) => prev + current[charIndex]);
        setCharIndex(charIndex + 1);
      } else {
        setDisplayedLines((prev) => [...prev, current]);
        setCurrentLine("");
        setCharIndex(0);
        setLineIndex(lineIndex + 1);
      }
    }, 15);

    return () => clearTimeout(timeout);
  }, [charIndex, lineIndex, isVisible]);

  useEffect(() => {
    if (!isVisible) {
      setDisplayedLines([]);
      setCurrentLine("");
      setLineIndex(0);
      setCharIndex(0);
      setIsTypingDone(false);
    }
  }, [isVisible]);

  const handleCommand = (cmd) => {
    let response = "";

    switch (cmd.toLowerCase()) {
      case "help":
        response =
          "Available commands: help, skills, experience, projects, contact, clear";
        break;
      case "skills":
        response = "Java, Spring Boot, React, Microservices";
        break;
      case "experience":
        response = "4.5+ years building scalable backend systems";
        break;
      case "projects":
        response = "Scrolling to projects section...";
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "smooth" });
        break;
      case "contact":
        response = "Opening contact section...";
        document
          .getElementById("contact")
          ?.scrollIntoView({ behavior: "smooth" });
        break;
      case "clear":
        setHistory([]);
        return;
      default:
        response = `Command not found: ${cmd}`;
    }

    setHistory((prev) => [...prev, `> ${cmd}`, response]);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleCommand(input);
      setHistoryIndex(-1);
      setInput("");
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;

      const newIndex =
        historyIndex < history.length - 1 ? historyIndex + 1 : historyIndex;
      setHistoryIndex(newIndex);

      const cmd = history.filter((line) => line.startsWith("> ")).reverse()[
        newIndex
      ];

      if (cmd) setInput(cmd.replace("> ", ""));
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();

      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
        return;
      }

      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);

      const cmd = history.filter((line) => line.startsWith("> ")).reverse()[
        newIndex
      ];

      if (cmd) setInput(cmd.replace("> ", ""));
    }

    if (e.key === "Tab") {
      e.preventDefault();

      const match = availableCommands.find((cmd) =>
        cmd.startsWith(input.toLowerCase()),
      );

      if (match) {
        setInput(match);
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-black text-green-400 flex items-center justify-center px-4 relative overflow-hidden"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParticlesBg />
      </div>
      <div className="relative z-20 flex flex-col items-center justify-center w-full">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-gray-200 mb-14 text-center leading-tight tracking-tight">
          Explore via <span className="text-green-400">Terminal</span>
        </h2>
        <div
          className="w-full max-w-3xl bg-black border border-green-500/30 rounded-xl p-6 font-mono text-sm sm:text-base shadow-lg relative z-20 
shadow-green-500/10 hover:shadow-green-500/20 transition"
        >
          <div className="flex items-center justify-between mb-4 border-b border-green-500/20 pb-2">
            <div className="flex gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full"></span>
              <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
              <span className="w-3 h-3 bg-green-500 rounded-full"></span>
            </div>

            <div className="text-xs text-green-400 opacity-70">
              nikhil@portfolio:~ (dev-terminal)
            </div>
          </div>

          {displayedLines.map((line, index) => (
            <div key={index}>{line}</div>
          ))}

          {isVisible && !isTypingDone && (
            <>
              <div>
                {currentLine}
                <span className="ml-1 animate-pulse text-green-400">▍</span>
              </div>

              <div className="text-green-500/50 text-xs mt-2">
                {!isTypingDone
                  ? "(Initializing terminal...)"
                  : "(Type 'help' to begin)"}
              </div>
            </>
          )}

          {isTypingDone && (
            <div className="mt-4">
              {history.map((line, index) => (
                <div key={index}>{line}</div>
              ))}

              <div className="flex items-center">
                <span className="mr-2 text-green-500">➜</span>

                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="bg-transparent outline-none text-green-400 flex-1"
                  placeholder="type 'help'..."
                  autoFocus
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Terminal;
