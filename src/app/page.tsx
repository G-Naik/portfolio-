import About from "./Components/About";
import Contact from "./Components/Contact";
import Home from "./Components/Home";
import NavigationBar from "./Components/NavigationBar";
import Projects from "./Components/Projects";

export default function Page () {
  return (
    <div>
        <NavigationBar />
        <Home />
        <About />
        <Projects />
        <Contact />
    </div>
  )
}