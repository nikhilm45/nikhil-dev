import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ParticlesBg from "./ParticlesBg";

gsap.registerPlugin(ScrollTrigger);

function Journey({ mode }) {
  const sectionRef = useRef();
  const contentRef = useRef();
  const [enablePin, setEnablePin] = useState(true);

  useEffect(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".panel");

      panels.forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0.3, y: 80, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            scrollTrigger: {
              trigger: panel,
              start: "top 60%",
              end: "bottom 40%",
              scrub: true,
            },
          },
        );
      });

      if (mode === "developer") {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + contentRef.current.offsetHeight * 0.8,
          pin: true,
          scrub: true,
        });
      }
    }, sectionRef);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden px-4"
    >
      <ParticlesBg />
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-300 mb-16 text-center z-20">
        My Experience
      </h2>
      <div
        ref={contentRef}
        className="w-full max-w-5xl px-6 space-y-20 md:space-y-28 relative z-20"
      >
        <div className="panel flex flex-col md:flex-row justify-between items-start gap-6 md:gap-10 transition-opacity duration-300">
          <div>
            <div className="text-3xl sm:text-5xl md:text-6xl font-bold flex items-center gap-2">
              <span>DELOITTE</span>
              <span className="text-green-400">.</span>
            </div>

            <p className="text-gray-400 text-lg mt-2">Full Stack Developer</p>
          </div>

          <div className="max-w-full md:max-w-md text-gray-300">
            <p>
              Developed backend systems and worked on bug fixes and enhancements
              in large-scale enterprise applications.
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Collaborated with cross-functional teams and improved system
              reliability.
            </p>
          </div>
        </div>

        <div className="panel flex flex-col md:flex-row justify-between items-start gap-6 md:gap-10 transition-opacity duration-300">
          <div>
            <div className="text-3xl sm:text-5xl md:text-6xl font-bold flex items-center gap-2">
              <span>COGNIZANT</span>
            </div>

            <p className="text-gray-400 text-lg mt-2">Software Engineer</p>
          </div>

          <div className="max-w-full md:max-w-md text-gray-300">
            <p>
              Worked on enterprise-grade applications using Java, Spring Boot,
              React, and Angular. Improved system performance and optimized API
              response times.
            </p>

            <p className="mt-4 text-sm text-gray-500">
              Built scalable backend services and contributed to production
              deployments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
