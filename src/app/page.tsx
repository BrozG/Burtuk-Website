import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { QuickLinks } from "@/components/QuickLinks";
import { PrincipalMessage } from "@/components/PrincipalMessage";
import { Departments } from "@/components/Departments";
import { Courses } from "@/components/Courses";
import { NewsNotices } from "@/components/NewsNotices";
import { CampusLife } from "@/components/CampusLife";
import { Gallery } from "@/components/Gallery";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <QuickLinks />
        <PrincipalMessage />
        <Departments />
        <Courses />
        <NewsNotices />
        <CampusLife />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
