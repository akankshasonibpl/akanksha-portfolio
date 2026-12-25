 
import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend Development",
    number: "01",
    skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    number: "02",
    skills: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    title: "Database",
    number: "03",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Tools & Platforms",
    number: "04",
    skills: ["Git", "GitHub", "Postman", "WordPress"],
  },
];

function Skills() {
  return (
    <section id="skills" className="relative max-w-6xl mx-auto px-6 py-28 overflow-hidden">

      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute w-80 h-80 bg-pink-600/20 blur-[130px] rounded-full right-0 top-20"
      />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
          My Expertise
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-5">
          Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Skills</span>
        </h2>

        <p className="text-gray-400 mb-14 max-w-2xl leading-7">
          Technologies and tools I use to build modern, responsive and
          user-friendly web applications.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group bg-[#15151f]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-7 hover:border-purple-500/50 hover:shadow-[0_10px_40px_rgba(147,51,234,0.15)] transition duration-300"
            >
              <div className="flex justify-between items-center mb-7">
                <h3 className="text-xl font-semibold text-white">
                  {group.title}
                </h3>
                <span className="text-purple-400/50 text-sm">
                  {group.number}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm hover:bg-purple-500/20 hover:border-purple-400 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Skills;
