import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Categories from "../components/Categories/Categories";
import MarketPrice from "../components/MarketPrice/MarketPrice";
import AIService from "../components/AIService/AIService";
import About from "../components/About/About";
import Contact from "../components/Contact/Contact";
import Footer from "../components/Footer/Footer";

import "./Home.css";

function Home({ language = "en" }) {
  return (
    <>
      <Navbar language={language} />
      <main className="home-page">
        <Hero language={language} />
        <Categories language={language} />
        <MarketPrice language={language} />
        <AIService language={language} />
        <About language={language} />
        <Contact language={language} />
      </main>

      <Footer language={language} />
    </>
  );
}

export default Home;