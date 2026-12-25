 
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    title: "Discord Backend",
    category: "Backend Development",
    description:
      "Developed a backend application with secure user authentication, JWT access and refresh tokens, HTTP-only cookies, password hashing, Zod validation and ImageKit avatar upload.",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Zod",
      "ImageKit",
    ],
    github: "https://github.com/akankshasonibpl/discord-project",
    githubText: "GitHub Repository",
  },
  {
    number: "02",
    title: "IBU Consulting Website",
    category: "Corporate Website Development",
    description:
      "Developed a professional corporate website for a global technology consulting company. Worked on presenting business services, technology solutions, company information and a structured user-friendly browsing experience.",
    tech: ["HTML5", "CSS3", "JavaScript", "WordPress"],
    live: "https://ibuconsulting.com/",
    liveText: "Live Website",
  },
  {
    number: "03",
    title: "WhatsApp Lite",
    category: "Full Stack Development",
    description:
      "Built a real-time messaging application with user authentication, conversation management and instant messaging using Socket.IO. Integrated frontend and backend functionality for a smooth chat experience.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "Redux",
    ],
  },
  {
    number: "04",
    title: "Authentication App",
    category: "Full Stack Development",
    description:
      "Created a full-stack authentication application with user registration, login, protected routes and authentication context to manage secure access to application pages.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
  },
];

function Projects() {
  return (
    <section
      id="projects"
      className="relative max-w-7xl mx-auto px-6 py-28 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute w-96 h-96 bg-purple-600/15 blur-[140px] rounded-full -left-40 top-20" />
      <div className="absolute w-80 h-80 bg-pink-600/10 blur-[130px] rounded-full right-0 bottom-10" />

      <div className="relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            04 / Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Projects
            </span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl leading-7">
            A selection of my development work, including backend systems,
            corporate websites and full-stack applications.
          </p>
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -7 }}
              className="group relative flex flex-col rounded-3xl p-7 md:p-8 bg-[#15151f]/80 backdrop-blur-xl border border-white/10 hover:border-purple-500/40 hover:shadow-[0_15px_45px_rgba(147,51,234,0.12)] transition duration-500"
            >
              <div className="flex items-center justify-between mb-7">
                <span className="text-purple-400 text-sm tracking-widest font-semibold">
                  PROJECT / {project.number}
                </span>

                <span className="text-purple-400 text-2xl group-hover:translate-x-1 group-hover:-translate-y-1 transition">
                  ↗
                </span>
              </div>

              <p className="text-pink-400 text-xs uppercase tracking-[2px] mb-3">
                {project.category}
              </p>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-purple-300 transition">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm leading-7 mb-7">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-full text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-4 pt-5 border-t border-white/10">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:text-purple-300 transition"
                  >
                    ↗ {project.githubText}
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:text-purple-300 transition"
                  >
                    ↗ {project.liveText}
                  </a>
                )}

                {!project.github && !project.live && (
                  <span className="text-sm text-gray-500">
                    Project details available on request
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
