 
import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="relative max-w-6xl mx-auto px-6 py-28 overflow-hidden">

      <motion.div
        animate={{ opacity: [0.15, 0.35, 0.15], scale: [1, 1.2, 1] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full -left-20 top-20"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
          Get To Know Me
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-10">
          About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Me</span>
        </h2>

        <div className="max-w-4xl bg-[#15151f]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 hover:border-purple-500/40 transition duration-500 shadow-[0_0_40px_rgba(147,51,234,0.06)]">
          <p className="text-gray-300 text-lg leading-8">
            I'm a passionate Full Stack Developer with a strong foundation
            in modern web technologies and Full Stack development.
            I enjoy building responsive, user-friendly web applications
            and turning ideas into meaningful digital experiences.
          </p>

          <p className="text-gray-400 leading-8 mt-6">
            My technical skills include React.js, JavaScript, Tailwind CSS,
            Node.js, Express.js and MongoDB. I continuously work on
            improving my development skills through practical projects
            and learning new technologies.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            {["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-full text-sm text-purple-300 bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 hover:border-purple-400 transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default About;
