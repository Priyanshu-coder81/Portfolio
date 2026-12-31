import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import MainHeader from "./components/MainHeader";
import MyWork from "./components/MyWork";
import Services from "./components/Services";

function App() {
  return (
    <div className="overflow-hidden font-Outfit leading-8 bg-white text-black dark:bg-darkTheme dark:text-white">
      <Header />
      <MainHeader />
      <About />
      <Experience />
      <MyWork />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
