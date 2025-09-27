import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Education from "../components/Education";
import Contact from "../components/Contact";
import References from "../components/References";
import Gallery from "../components/Gallery";



export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Education />
      <Gallery /> 
      <References />
      <Contact />
    </>
  );
}
