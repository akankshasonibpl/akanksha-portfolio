function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6 text-center">
      <p className="text-gray-400 text-sm">
        Designed & Built by{" "}
        <span className="text-purple-400 font-semibold">
          Akanksha Soni
        </span>
      </p>

      <p className="text-gray-600 text-xs mt-3">
        © {new Date().getFullYear()} All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;