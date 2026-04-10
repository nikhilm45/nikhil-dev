import { useEffect, useRef } from "react";
import ParticlesBg from "./ParticlesBg";

const skills = [
  {
    name: "Java",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  },
  {
    name: "Spring",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  },
  {
    name: "Microservices",
    img: "https://img.icons8.com/ios-filled/100/ffffff/microservices.png",
  },

  {
    name: "React",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Angular",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
  },

  {
    name: "JavaScript",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TypeScript",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },

  {
    name: "HTML",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },

  {
    name: "AWS",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
  },

  {
    name: "Jenkins",
    img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jenkins/jenkins-original.svg",
  },
];

function SkillsDepthFlow() {
  const containerRef = useRef(null);
  const angle = useRef(0);
  const velocity = useRef(0);
  const dragging = useRef(false);
  const lastX = useRef(0);
  const raf = useRef(null);

  useEffect(() => {
    const items = containerRef.current.children;

    const animate = () => {
      velocity.current *= 0.94;
      angle.current += 0.002 + velocity.current;

      const total = items.length;

      for (let i = 0; i < total; i++) {
        const el = items[i];

        const itemAngle = (i / total) * Math.PI * 2 + angle.current;

        const isMobile = window.innerWidth < 640;

        const radiusX = isMobile ? 180 : 380;
        const radiusY = isMobile ? 80 : 140;

        const x = Math.sin(itemAngle) * radiusX;
        const y = Math.cos(itemAngle) * radiusY * 0.6;
        const z = Math.cos(itemAngle);

        const scale = isMobile ? 0.6 + (z + 1) * 0.25 : 0.7 + (z + 1) * 0.35;
        const opacity = 0.3 + (z + 1) * 0.35;
        const blur = (1 - z) * 3;

        const isFront = z > 0.92;

        el.style.transform = `
          translate(-50%, -50%)
          translateX(${x}px)
          translateY(${y}px)
          scale(${scale})
        `;

        el.style.opacity = opacity;
        el.style.zIndex = Math.floor(scale * 100);
        el.style.filter = `blur(${blur}px)`;

        const card = el.querySelector(".card");

        if (isFront) {
          card.style.background = "rgba(255,255,255,0.12)";
          card.style.borderColor = "rgba(255,255,255,0.25)";
          card.style.boxShadow = "0 20px 80px rgba(255,255,255,0.12)";
        } else {
          card.style.background = "rgba(255,255,255,0.04)";
          card.style.borderColor = "rgba(255,255,255,0.08)";
          card.style.boxShadow = "none";
        }
      }

      raf.current = requestAnimationFrame(animate);
    };

    animate();
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const onMouseDown = (e) => {
    dragging.current = true;
    lastX.current = e.clientX;
  };

  const onMouseMove = (e) => {
    if (!dragging.current) return;

    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;

    velocity.current = dx * 0.0006;
  };

  const onMouseUp = () => {
    dragging.current = false;
  };

  const handleTilt = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const dy = (e.clientY - rect.top - rect.height / 2) / rect.height;

    containerRef.current.style.transform = `
      rotateY(${dx * 8}deg)
      rotateX(${-dy * 5}deg)
    `;
  };

  return (
    <div
      className="relative min-h-screen py-24 md:py-32 flex items-center justify-center overflow-hidden isolate select-none
                 bg-gradient-to-b from-black via-[#050505] to-black"
      onMouseDown={onMouseDown}
      onMouseMove={(e) => {
        onMouseMove(e);
        handleTilt(e);
      }}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParticlesBg />
      </div>

      <div className="perspective-[1200px] relative flex flex-col items-center justify-center w-full">
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[400px] h-[120px]
                        bg-white/10 blur-[80px] rounded-full pointer-events-none"
        />
        <h2 className="text-3xl sm:text-5xl font-semibold text-gray-300 mb-12 md:mb-16 text-center">
          Technical Expertise
        </h2>
        <div
          ref={containerRef}
          className="relative z-30 w-full max-w-[1000px] h-[350px] sm:h-[450px] md:h-[500px] transition-transform duration-300"
        >
          {skills.map((skill) => (
            <div key={skill.name} className="absolute top-1/2 left-1/2">
              <div
                className="card px-3 py-2 sm:px-5 sm:py-3 md:px-6 md:py-4 rounded-xl border backdrop-blur-md
                              transition-all duration-300 flex flex-col items-center
                              hover:scale-105"
              >
                <img
                  src={skill.img}
                  alt={skill.name}
                  className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16"
                />

                <span className="text-white text-xs sm:text-sm font-medium">
                  {skill.name}
                </span>

                <div className="mt-2 w-full opacity-20 scale-y-[-1] blur-[2px]">
                  <img
                    src={skill.img}
                    alt=""
                    className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SkillsDepthFlow;
