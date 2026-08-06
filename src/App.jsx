import { Hero } from "@/sections/Hero";
import { NavBar } from "@/layout/NavBar";
import { Experience } from "@/sections/Experiences";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Project";
import { Testimonials } from "@/sections/Testimonials";
import { Contacts } from "@/sections/Contact";
import { Footer } from "@/layout/Footer";

function App() {
  return (
    <div>
      <NavBar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Testimonials />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;