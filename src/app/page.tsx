import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { FieldTested } from "@/components/FieldTested";
import { BuiltBy } from "@/components/BuiltBy";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <FieldTested />
        <BuiltBy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
