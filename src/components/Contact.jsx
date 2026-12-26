
const ACCESS_KEY = import.meta.env.VITE_WEBFORM_ACCESS_KEY?.trim();
console.log("Access key loaded:", !!ACCESS_KEY);
console.log("Access key length:", ACCESS_KEY?.length);

function Contact() {
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!ACCESS_KEY) {
      alert("Access Key missing! Please check Vercel Environment Variables.");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Remove any previous access_key and add the current key
    formData.delete("access_key");
    formData.append("access_key", ACCESS_KEY);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        alert("Message sent successfully!");
        form.reset();
      } else {
        console.error("Web3Forms Error:", result);
        alert(result.message || "Message could not be sent. Please try again.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24">

      {/* Heading */}
      <div className="flex flex-wrap items-center gap-4 mb-12">
        <p className="text-purple-400 uppercase tracking-[4px] text-sm">
          Contact
        </p>

        <h2 className="text-4xl font-bold">
          Let's Work <span className="text-purple-400">Together</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12">

        {/* Left Side */}
        <div>
          <h3 className="text-2xl font-semibold mb-6">
            Contact Information
          </h3>

          <p className="text-gray-400 leading-7 mb-8">
            I'm open to frontend and full-stack developer opportunities.
            Have an opportunity or project in mind? Let's connect!
          </p>

          <p className="text-gray-500 text-sm mb-2">
            Email Address
          </p>

          <a
            href="mailto:akankshasoni.bpl@gmail.com"
            className="text-purple-400 hover:text-purple-300"
          >
            akankshasoni.bpl@gmail.com
          </a>

          <div className="flex gap-6 mt-10 text-gray-400">
            <a
              href="https://github.com/akankshasonibpl"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-400"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/akanksha-soni-138841144/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-purple-400"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-[#15151f] border border-white/10 rounded-2xl p-8">

          <h3 className="text-2xl font-semibold mb-2">
            Send a Message
          </h3>

          <p className="text-gray-400 text-sm mb-8">
            Have a project in mind? Let's talk.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                className="w-full bg-[#09090f] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                className="w-full bg-[#09090f] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Job opportunity / Project"
                required
                className="w-full bg-[#09090f] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">
                Message
              </label>

              <textarea
                name="message"
                rows="5"
                placeholder="Write your message..."
                required
                className="w-full bg-[#09090f] border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500 resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition cursor-pointer"
            >
              Send Message →
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
