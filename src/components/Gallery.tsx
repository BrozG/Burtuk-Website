import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ImageIcon } from "lucide-react";

const images = [
  { src: "/images/gallery-1.jpg", alt: "Campus entrance", span: "md:col-span-2 md:row-span-2" },
  { src: "/images/gallery-2.jpg", alt: "Students in library", span: "md:col-span-1 md:row-span-1" },
  { src: "/images/gallery-3.jpg", alt: "Science lab", span: "md:col-span-1 md:row-span-1" },
  { src: "/images/gallery-4.jpg", alt: "Graduation day", span: "md:col-span-2 md:row-span-1" },
];

export function Gallery() {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 flex items-center gap-3">
              <ImageIcon className="text-primary w-8 h-8" />
              Photo Gallery
            </h2>
            <p className="text-muted-foreground text-lg">
              Glimpses of vibrant life, events, and modern infrastructure at our college campus.
            </p>
          </div>
          <Button variant="default" className="rounded-full shrink-0">
            View All Photos
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[280px]">
          {images.map((img, i) => (
            <div key={i} className={`relative rounded-2xl overflow-hidden group ${img.span}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                  {img.alt}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
