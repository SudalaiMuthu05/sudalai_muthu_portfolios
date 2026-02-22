import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Experience from "./components/Experience";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ResumeBar from "./components/ResumeBar";
import Cursor from "./components/Cursor";
import Loader from "./components/Loader";
import { useState } from "react";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="min-h-screen bg-[#0a0a0a] text-gray-200 pb-24 relative">
          <Cursor />
          <Navigation />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Experience />
          <Achievements />
          <Contact />
          <Footer />
          <ResumeBar />
        </div>
      )}
    </>
  );
}

export default App;