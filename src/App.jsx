import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import Hero from './components/hero/Hero';
import About from './components/about/About';
import Skills from './components/skills/Skills';
import Projects from './components/projects/Projects';
import Certificates from './components/certificates/Certificates';
import Contact from './components/contact/Contact';

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="container" id="content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
