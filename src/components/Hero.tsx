import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center overflow-hidden bg-slate-900">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="College Campus Banner"
          fill
          priority
          className="object-cover opacity-40 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
      </div>

      <div className="container relative z-10 px-4 py-32 sm:py-48 lg:py-56 mx-auto text-center flex flex-col items-center gap-6">
        <div className="inline-flex items-center rounded-full bg-primary/20 px-3 py-1 text-sm font-medium text-primary-foreground ring-1 ring-inset ring-primary/20 mb-4 backdrop-blur-sm">
          A Premier Institute of Higher Education
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl text-balance">
          Welcome to Sikkim Government College{" "}
          <span className="text-primary">Burtuk</span>
        </h1>

        <p className="mt-4 text-lg sm:text-xl text-slate-300 max-w-2xl text-balance">
          Empowering minds, shaping futures. Discover a world of academic excellence and holistic development in the heart of Sikkim.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Button size="lg" className="w-full sm:w-auto text-lg h-12 px-8 rounded-full">
            Explore Courses
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-12 px-8 rounded-full bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white backdrop-blur-sm">
            Apply Now
          </Button>
        </div>

        {/* Stats Section below Hero Text */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pt-8 border-t border-white/10 w-full max-w-4xl">
          <div className="flex flex-col gap-1">
            <span className="text-3xl font-bold text-white">40+</span>
            <span className="text-sm text-slate-400">Programs Offered</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-3xl font-bold text-white">3,500+</span>
            <span className="text-sm text-slate-400">Active Students</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-3xl font-bold text-white">150+</span>
            <span className="text-sm text-slate-400">Expert Faculty</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-3xl font-bold text-white">15+</span>
            <span className="text-sm text-slate-400">Departments</span>
          </div>
        </div>
      </div>
    </section>
  );
}
