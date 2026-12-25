import Experience from "./components/Experience";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="min-h-screen bg-[#09090f] text-white">
      <Navbar />
      <Hero />
      <About/>
       <Skills />
       <Experience />
       <Projects/>
       <Contact/>
       <Footer/>
    </main>
  );
}

export default App;