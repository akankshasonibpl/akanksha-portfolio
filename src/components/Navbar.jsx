
function Navbar() {
  return (
    <nav className="max-w-6xl mx-auto px-6 py-7 flex justify-between items-center">

      <h2 className="text-2xl font-bold">
        AK<span className="text-purple-500">.</span>
      </h2>

      <div className="hidden md:flex gap-8 text-sm text-gray-400">
        <a href="#about" className="hover:text-purple-400">About</a>
        <a href="#skills" className="hover:text-purple-400">Skills</a>
        <a href="#experience" className="hover:text-purple-400">Experience</a>
        <a href="#projects" className="hover:text-purple-400">Projects</a>
        <a href="#contact" className="hover:text-purple-400">Contact</a>
      </div>

      <a
        href="#contact"
        className="border border-purple-500 px-5 py-2 rounded-full text-sm hover:bg-purple-600 transition"
      >
        Let's Talk
      </a>

    </nav>
  );
}

export default Navbar;
