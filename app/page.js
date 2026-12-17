import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Coaching from "@/components/Coaching";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import ScrollProgress from "@/components/ScrollProgress";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Coaching />
        <About />
        <Approach />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
