 
import { motion } from "framer-motion";

const responsibilities = [
  "Developed and maintained responsive websites using HTML5, CSS3 and JavaScript.",
  "Built clean, user-friendly interfaces with a focus on responsive layouts and usability.",
  "Improved website functionality, resolved UI issues and maintained cross-browser compatibility.",
  "Customized WordPress themes and plugins according to client requirements.",
  "Worked on website content updates and layout improvements.",
  "Collaborated on design requirements and delivered consistent web experiences.",
];

const backendSkills = [
  "Node.js",
  "Express.js",
  "REST APIs",
  "MongoDB",
  "Mongoose",
  "JWT Authentication",
  "Zod Validation",
  "Cookie-based Authentication",
  "ImageKit Integration",
];

function Experience() {
  return (
    <section
      id="experience"
      className="relative max-w-7xl mx-auto px-6 py-28 overflow-hidden"
    >
      <div className="absolute w-96 h-96 bg-purple-600/15 blur-[140px] rounded-full -left-40 top-20" />

      <div className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <p className="text-purple-400 uppercase tracking-[4px] text-sm mb-3">
            03 / Experience
          </p>

          <h2 className="text-4xl md:text-5xl font-bold">
            Professional{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              Experience
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-[0.8fr_1.5fr] gap-10 md:gap-16 border-t border-white/10 pt-10"
        >
          {/* LEFT SIDE */}
          <div>
            <p className="text-purple-400 text-sm font-medium mb-4">
              Professional Role
            </p>

            <h3 className="text-3xl font-bold text-white">
              Web Developer
            </h3>

            <p className="text-xl text-purple-300 mt-3">
              Tanish Analytics
            </p>

            <p className="text-gray-500 text-sm mt-4">
              Web Development · Website Solutions
            </p>

            <div className="w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mt-7" />

            <div className="mt-10">
              <p className="text-gray-400 text-sm mb-4">
                Core Technologies
              </p>

              <div className="flex flex-wrap gap-2">
                {["HTML5", "CSS3", "JavaScript", "WordPress"].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-full text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>
            <h4 className="text-xl font-semibold text-white mb-6">
              Responsibilities & Contributions
            </h4>

            <ul className="space-y-4">
              {responsibilities.map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                  className="flex gap-3 text-gray-400 leading-7 text-sm md:text-base"
                >
                  <span className="text-purple-400 mt-1">✦</span>
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* FULL STACK DEVELOPMENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 border-t border-white/10 pt-10"
        >
          <p className="text-purple-400 uppercase tracking-[3px] text-xs mb-3">
            Beyond Professional Experience
          </p>

          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Full Stack Development
          </h3>

          <p className="text-gray-400 leading-7 max-w-3xl mb-7">
            Expanding my development expertise through hands-on projects,
            building backend services, REST APIs, authentication systems
            and database-driven applications using the MERN stack.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                title: "Backend Development",
                desc: "Node.js, Express.js, server-side logic and REST API development.",
              },
              {
                title: "Database Management",
                desc: "MongoDB, Mongoose schemas, data modelling and CRUD operations.",
              },
              {
                title: "Authentication & Security",
                desc: "JWT, HTTP-only cookies, bcrypt password hashing and Zod validation.",
              },
              {
                title: "Frontend Development",
                desc: "React.js, JavaScript, Tailwind CSS and reusable UI components.",
              },
              {
                title: "API Integration",
                desc: "Connecting frontend applications with backend services and APIs.",
              },
              {
                title: "Tools & Integrations",
                desc: "Git, GitHub, Postman and ImageKit for media uploads.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -5 }}
                className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 transition duration-300"
              >
                <h4 className="text-white font-semibold mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-400 text-sm leading-6">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 mt-7">
            {backendSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-2 rounded-full text-xs text-purple-300 bg-purple-500/10 border border-purple-500/20"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;
