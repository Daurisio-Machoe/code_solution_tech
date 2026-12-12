
import Header from "./components/layout/header/Header";

import Hero from "@/sections/hero/Hero";
import Skills from '@/sections/skills/Skills'
import Services from "@/sections/services/Services";
import Projects from "@/sections/projects/Projects";
import About from "@/sections/about/About";
import Footer from "@/sections/footer/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <Skills />

        <Services />

        <Projects />

        <About />
      </main>
      
      <Footer />
    </>
  );
}

export default App;