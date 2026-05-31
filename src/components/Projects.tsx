import { FiArrowUpRight } from "react-icons/fi";
import InViewSection from "./InViewSection";

const projects = [
  {
    title: "Dreamlytix",
    description:
      "India's ed-tech development agency building custom websites, admin panels, and mobile apps for schools, gyms, and growing businesses — 150+ institutions digitized.",
    tech: [
      "Next.js",
      "Typescript",
      "Tailwind CSS",
      "framer-motion",
      "Node.js",
      "Nodemailer",
    ],
    link: "https://www.dreamlytix.com/",
    gradient: "from-indigo-500/20 to-blue-500/10",
    stage: "Live",
  },
  {
    title: "Novacoat",
    description:
      "Professional painting contractor based in West Bengal, offering expert residential and commercial painting services with quality finishes and reliable workmanship.",
    tech: [
      "Next.js",
      "Tailwind CSS",
      "JavaScript",
      "NodeJS",
      "Nodemailer",
      "MongoDB",
    ],
    link: "https://www.novacoat.co.in/",
    gradient: "from-yellow-500/20 to-orange-500/10",
    stage: "Live",
  },
  {
    title: "The Bengal Eye",
    description:
      "India's ground-rooted Bengali news portal covering politics, technology, entertainment, and local stories — from every village to Delhi, in English and বাংলা.",
    tech: [
      "Next.js",
      "Tailwind CSS",
      "JavaScript",
      "NodeJS",
      "MongoDB",
      "Redux",
    ],
    link: "https://the-bengal-eye-news.vercel.app/",
    gradient: "from-orange-500/20 to-red-500/10",
    stage: "Development",
  },
];

export default function Projects() {
  return (
    <InViewSection
      id="projects"
      className="relative py-16 sm:py-20 md:py-28 px-4 sm:px-6 z-10"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-blue-400 text-xs sm:text-sm uppercase tracking-wider mb-4 text-center fade-up">
          {">"} Projects
        </h2>
        <p
          className="text-gray-500 text-sm sm:text-base text-center mb-8 sm:mb-12 max-w-4xl mx-auto fade-up"
          style={{ transitionDelay: "0.1s" }}
        >
          Led feature development and production releases, ensuring high-quality
          user experiences and reliable performance
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, i) => (
            <a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative glass rounded-xl p-4 sm:p-6 group cursor-pointer transition-all duration-500 hover:shadow-glow-sm hover:-translate-y-2 overflow-hidden fade-up-lg block"
              style={{ transitionDelay: `${0.15 + i * 0.15}s` }}
            >
              <div
                className={`absolute inset-0 bg-linear-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl`}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-white font-bold text-lg sm:text-xl group-hover:text-gradient transition-all duration-300">
                      {project.title}
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[8px] font-semibold tracking-wider border ${
                        project.stage === "Live"
                          ? "bg-green-500/10 text-green-400 border-green-500/30"
                          : "bg-amber-500/10 text-amber-400 border-amber-500/30"
                      }`}
                      aria-label={`Status: ${project.stage}`}
                    >
                      <span className="relative flex w-1.5 h-1.5">
                        <span
                          className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            project.stage === "Live"
                              ? "bg-green-400"
                              : "bg-amber-400"
                          }`}
                        />
                        <span
                          className={`relative inline-flex rounded-full w-1.5 h-1.5 ${
                            project.stage === "Live"
                              ? "bg-green-400"
                              : "bg-amber-400"
                          }`}
                        />
                      </span>
                      {project.stage}
                    </span>
                  </div>
                  <FiArrowUpRight
                    className="text-gray-600 group-hover:text-blue-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shrink-0"
                    size={20}
                  />
                </div>
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/5 text-gray-400 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </InViewSection>
  );
}
