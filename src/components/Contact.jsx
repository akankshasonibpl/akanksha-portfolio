 function Contact() {
  const gmailLink =
    "https://mail.google.com/mail/?view=cm&to=akankshasoni.bpl@gmail.com";

  return (
    <section
      id="contact"
      className="relative z-20 max-w-6xl mx-auto px-6 py-24"
    >
      <div className="flex flex-wrap items-center gap-4 mb-12">
        <p className="text-purple-400 uppercase tracking-[4px] text-sm">
          Contact
        </p>

        <h2 className="text-4xl font-bold">
          Let's Work <span className="text-purple-400">Together</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-semibold mb-6">
            Let's Connect
          </h3>

          <p className="text-gray-400 leading-7 mb-8">
            I'm open to Web Developer and Full Stack Developer
            opportunities. Have an opportunity or project in mind?
            Let's connect!
          </p>

          <p className="text-gray-500 text-sm mb-2">
            Email Address
          </p>

          <a
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-30 text-purple-400 hover:text-purple-300"
          >
            akankshasoni.bpl@gmail.com
          </a>

          <div className="flex gap-6 mt-10 text-gray-400">
            <a
              href="https://github.com/akankshasonibpl"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/akanksha-soni-138841144/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="relative z-30 bg-[#15151f] border border-white/10 rounded-2xl p-8">
          <h3 className="text-2xl font-semibold mb-4">
            Have an Opportunity?
          </h3>

          <p className="text-gray-400 leading-7 mb-8">
            I'm always interested in discussing new opportunities,
            collaborations and exciting projects.
          </p>

          <a
            href={gmailLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg transition cursor-pointer"
          >
            Contact Me →
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;