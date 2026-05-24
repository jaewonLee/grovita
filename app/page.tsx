import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Business from "./components/Business";
import Products from "./components/Products";
import History from "./components/History";
import Shopping from "./components/Shopping";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Business />
      <Products />
      <History />
      <Shopping />
      <Contact />
      <Footer />
    </main>
  );
}
