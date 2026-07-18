import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <hr className="divider" />
        <Features />
        <hr className="divider" />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
