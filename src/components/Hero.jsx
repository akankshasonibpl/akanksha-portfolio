 
import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden max-w-7xl mx-auto px-6">

      {/* Animated Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute w-96 h-96 bg-purple-600/30 blur-[130px] rounded-full top-10 right-10 pointer-events-none"
      />

      <motion.div
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-72 h-72 bg-pink-600/20 blur-[120px] rounded-full bottom-0 left-10 pointer-events-none"
      />

      <div className="relative z-10 grid md:grid-cols-2 items-center gap-16 w-full py-20">

        {/* LEFT CONTENT */}
        <div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 px-4 py-2 rounded-full mb-8"
          >
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-sm">
              Open to Opportunities
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-purple-400 tracking-[5px] uppercase text-sm mb-5"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            Akanksha Soni.
            <span className="text-transparent whitespace-nowrap bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500">
            
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 mt-7"
          >
             
            <span className="text-purple-500"></span>
            Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-gray-400 max-w-xl mt-5 leading-8"
          >
            I build responsive, user-friendly web applications using React.js,
            JavaScript, Node.js and modern web technologies.
            Passionate about creating clean and meaningful digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <motion.a
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              href="#projects"
              className="bg-gradient-to-r from-purple-600 to-pink-600 px-7 py-3 rounded-full shadow-lg shadow-purple-600/25 hover:shadow-pink-500/30 transition"
            >
              View My Work →
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              href="#contact"
              className="border border-purple-400/50 px-7 py-3 rounded-full hover:bg-purple-500/10 transition"
            >
              Contact Me
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              href="/Akanksha_Soni_Resume.pdf"
              download
              className="border border-white/20 px-7 py-3 rounded-full hover:border-purple-400 transition"
            >
              Download Resume ↓
            </motion.a>
          </motion.div>
        </div>

        {/* RIGHT PROFILE PHOTO */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.4 }}
          className="flex justify-center items-center relative"
        >
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute w-80 h-80 md:w-96 md:h-96 bg-purple-600/40 blur-[100px] rounded-full"
          />

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 border-2 border-purple-400/60 shadow-[0_0_60px_rgba(168,85,247,0.4)]"
          >
            <img
              src="/profile2.webp"
              alt="Akanksha Soni"
              className="w-full h-full rounded-full object-cover object-center"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
