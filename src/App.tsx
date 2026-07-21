import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import { profile } from './content';

function App() {
  return (
    <div className="min-h-screen bg-[#eef5f8] text-[#17242c]">
      <Header />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Contact />
      </main>

      <footer className="border-t border-slate-200/80 bg-white/45">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">
              © {new Date().getFullYear()} {profile.name} - construit avec React, TypeScript & Tailwind.
            </p>
            <p className="text-sm text-slate-500">
              Portfolio clair, vivant, et ancré dans des projets réels.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
