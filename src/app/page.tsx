import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Resume from "@/components/Resume";
import PinUnderFooter from "@/components/PinUnderFooter";

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <div id="resume" className="scroll-mt-16" />
      <PinUnderFooter>
        <Resume />
      </PinUnderFooter>
    </>
  );
}
