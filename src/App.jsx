import './App.css';
import Contact from './Contacts';
import Hero from './Hero';
import Navigation from './Navigation';
import Projects from './Projects';
import Skills from './Skills';

function App() {
  return (
    <div>
      <Navigation />
      <div className="portfolio">
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </div>
    </div>
  );
}

export default App;
