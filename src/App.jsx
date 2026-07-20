import useLenis from "./hooks/useLenis"
import Navbar from "./components/Navbar"
import Cursor from "./components/Cursor/Cursor";
import Hero from "./components/Hero/Hero"
import Work from "./components/Work/Work.jsx";
import FocusBanner from "./components/FocusBanner"
import Stats from "./components/Stats"
import Gallery from "./components/Gallery"
import About from "./components/About"
import Experience from "./components/Experience"
import Awards from "./components/Awards"
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer"


function App() {
  useLenis()
  return (
    <>
  <Cursor />

  <Navbar />
  <Hero />
  <Work />
  <Gallery />
  <About />
  <Experience />
  <Awards />
  <Contact />
  <Footer />
</>
  )
}

export default App
