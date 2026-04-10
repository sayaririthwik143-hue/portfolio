/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/ui/Navbar";
import { Background3D } from "@/components/3d/Background3D";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";
import { Stats } from "@/components/sections/Stats";
import { WhyChooseMe } from "@/components/sections/WhyChooseMe";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function App() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-white selection:text-black">
      <CustomCursor />
      <Background3D />
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
        <Testimonials />
        <Stats />
        <WhyChooseMe />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
