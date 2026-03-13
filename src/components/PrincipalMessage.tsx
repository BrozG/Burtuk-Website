import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Quote } from "lucide-react";

export function PrincipalMessage() {
  return (
    <section className="py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div className="relative">
            {/* Background design element */}
            <div className="absolute -inset-4 bg-primary/10 rounded-3xl transform -rotate-3 transition-transform hover:rotate-0 duration-500 ease-in-out" />

            <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl ring-1 ring-black/10">
              <Image
                src="/images/principal.jpg"
                alt="Principal"
                fill
                className="object-cover object-center"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white">
                  <h3 className="text-xl sm:text-2xl font-bold">Dr. Sunita Kharel</h3>
                  <p className="text-white/80 font-medium">Principal, SGC Burtuk</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -right-6 -bottom-6 bg-white p-4 sm:p-6 rounded-2xl shadow-xl hidden sm:block">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Quote className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Excellence</p>
                  <p className="text-xs text-muted-foreground">Since 2025</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="flex flex-col gap-6 lg:pl-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Principal&apos;s Desk
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
                Nurturing Future <br className="hidden lg:block" />
                <span className="text-primary">Leaders & Innovators</span>
              </h2>
            </div>

            <div className="prose prose-slate prose-lg text-muted-foreground">
              <p>
                Welcome to Sikkim Government College Burtuk. Our institution stands as a beacon of learning, dedicated to shaping the multifaceted development of our students alongside academic brilliance.
              </p>
              <p>
                We believe in an education that goes beyond textbooks. In our rapidly evolving world, we equip our students with critical thinking, ethical grounding, and the practical skills necessary to navigate and lead in society. Our experienced faculty and continuous infrastructure upgrades ensure a dynamic learning environment.
              </p>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <Button size="lg" className="rounded-full h-12 px-8">
                Read Full Message
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
