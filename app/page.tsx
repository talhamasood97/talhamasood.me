import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Education from "@/components/Education";
import Principles from "@/components/Principles";
import CaseStudies from "@/components/CaseStudies";
import Projects from "@/components/Projects";
import Toolkit from "@/components/Toolkit";
import Now from "@/components/Now";
import Shelf from "@/components/Shelf";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <div className="page-wrap">
          <Hero />
        </div>
        <div className="page-wrap">
          <Work />
        </div>
        <div className="page-wrap">
          <Education />
        </div>
        <div className="page-wrap">
          <Principles />
        </div>
        <div className="page-wrap">
          <CaseStudies />
        </div>
        <div className="page-wrap">
          <Projects />
        </div>
        <div className="page-wrap">
          <Toolkit />
        </div>
        <div className="page-wrap">
          <Now />
        </div>
        <div className="page-wrap">
          <Shelf />
        </div>
      </main>
      <Footer />
    </>
  );
}
