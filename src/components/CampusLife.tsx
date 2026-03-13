import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const lifeCards = [
  {
    title: "Sports & Athletics",
    image: "/images/life-sports.jpg",
    tags: ["Football", "Basketball", "Athletics"],
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "Hostel Facilities",
    image: "/images/life-hostel.jpg",
    tags: ["Accommodation", "Dining"],
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "NSS / NCC",
    image: "/images/life-nss.jpg",
    tags: ["Community Service", "Discipline"],
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Cultural Events",
    image: "/images/life-cultural.jpg",
    tags: ["Festivals", "Competitions"],
    span: "md:col-span-2 md:row-span-1",
  },
];

export function CampusLife() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            Campus Life @ Burtuk
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience a vibrant community that encourages holistic development, cultural expression, and lifelong friendships.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-[250px] max-w-6xl mx-auto">
          {lifeCards.map((card, index) => (
            <div
              key={index}
              className={`relative rounded-3xl overflow-hidden group ${card.span}`}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8">
                <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {card.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-md">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
