import HeroSlider from "../components/HeroSlider";
import Features from "../components/Features";
import About from "../components/About";
import Gallery from "../components/Gallery";
import Newsletter from "../components/Newsletter";
import Navbar from "../components/Navber";
import Hero from "../components/Hero";
import Instagram from "../components/Instagram";
import Section from "../components/Sections";
import Footer from "../components/Footer";

const Home = () => (
  <>
    <Navbar />
    <Hero />
    <HeroSlider />
    <Instagram/>
    <About />
    <Features />
    <Section/>
    <Newsletter />
    <Gallery />
    <Footer/>
  </>
);

export default Home;
