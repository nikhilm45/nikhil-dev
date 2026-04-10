import { useEffect } from "react";
import gsap from "gsap";
import ParticlesBg from "./ParticlesBg";

function Projects() {
  const projects = [
    {
      title: "TweetApp (Spring Boot)",
      desc: "Built a scalable microservice-based backend for a social media app with authentication, tweet management, and user interactions.",
      tech: "Spring Boot, REST APIs, MySQL",
      link: "https://github.com/nikhilm45/TweetApp-Spring",
    },
    {
      title: "Pension Management System",
      desc: "Developed a secure system to manage pension details with role-based access and data processing workflows.",
      tech: "Java, Spring Boot, Microservices",
      link: "https://github.com/nikhilm45/PensionManagementSystem",
    },
    {
      title: "Face Recognition Attendance System",
      desc: "Implemented an AI-based attendance system using face recognition to automate user identification and tracking.",
      tech: "Python, OpenCV, Machine Learning",
      link: "https://github.com/nikhilm45/face-recognition-attendance-management-system",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".card",
        { opacity: 0, y: 80 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2 },
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-10 bg-black text-white relative overflow-hidden">
      <ParticlesBg />

      <h2 className="text-3xl sm:text-4xl font-bold mb-12 relative z-20">
        Projects
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch w-full max-w-6xl relative z-20">
        {projects.map((project, index) => (
          <div key={index} className="group relative">
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-xl"></div>

            <div
              className="card p-5 sm:p-6 pb-8 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 will-change-transform flex flex-col h-full"
              onMouseMove={(e) => {
                const card = e.currentTarget;
                const rect = card.getBoundingClientRect();

                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const rotateX = (y - rect.height / 2) / 25;
                const rotateY = (rect.width / 2 - x) / 25;

                card.style.transform = `
                  perspective(1000px)
                  rotateX(${rotateX}deg)
                  rotateY(${rotateY}deg)
                  scale(1.05)
                `;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = `
                  perspective(1000px)
                  rotateX(0deg)
                  rotateY(0deg)
                  scale(1)
                `;
              }}
            >
              <div className="flex-grow">
                <h3 className="text-xl sm:text-2xl font-semibold">
                  {project.title}
                </h3>

                <p className="text-gray-300 mt-2 text-sm sm:text-base">
                  {project.desc}
                </p>

                <p className="text-sm text-gray-400 mt-4">{project.tech}</p>
              </div>

              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block px-4 py-2 border border-white/30 rounded-lg text-sm hover:bg-white hover:text-black transition text-center"
              >
                View Project →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
