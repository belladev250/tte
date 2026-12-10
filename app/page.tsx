import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import Journey from "@/components/Journey";
import WhatWeCreate from "@/components/WhatWeCreate";
import Approach from "@/components/Approach";
import Support from "@/components/Support";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <main>
        <WhoWeAre />
        <Journey />
        <WhatWeCreate />
        <Approach />
        <Support />
      </main>
      <Footer />
    </>
  );
}
