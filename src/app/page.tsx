import Masthead from "./components/Masthead";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import NextChapter from "./components/NextChapter";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import RevealObserver from "./components/RevealObserver";
import Sky from "./components/Sky";
import WandTrail from "./components/WandTrail";
import Snitch from "./components/Snitch";
import Toast from "./components/Toast";

export default function Home() {
  return (
    <>
      <RevealObserver />
      <Sky />
      <WandTrail />
      <Snitch />
      <Toast />
      <Masthead />
      <main className="relative z-[1]">
        <Hero />
        <Experience />
        <NextChapter />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  );
}
