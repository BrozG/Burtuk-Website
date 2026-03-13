import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, GraduationCap, Users } from "lucide-react";
import Image from "next/image";

const courses = [
  {
    title: "Bachelor of Arts (B.A.)",
    focus: "Humanities & Social Sciences",
    duration: "3 Years / 4 Years (Honours)",
    intake: "400 Seats",
    image: "/images/course-ba.jpg",
    description: "Comprehensive program offering specializations in English, Nepali, Political Science, History, Sociology, and Economics.",
  },
  {
    title: "Bachelor of Commerce (B.Com)",
    focus: "Business & Accountancy",
    duration: "3 Years / 4 Years (Honours)",
    intake: "150 Seats",
    image: "/images/course-bcom.jpg",
    description: "Build a strong foundation in commerce, business studies, accounting, and economics for a successful corporate career.",
  },
  {
    title: "Master of Arts (M.A.)",
    focus: "Postgraduate Studies",
    duration: "2 Years",
    intake: "50 Seats",
    image: "/images/course-ma.jpg",
    description: "Advanced studies and research opportunities in select humanities subjects with expert faculty guidance.",
  }
];

export function Courses() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Our Academic Programs
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Discover undergraduate and postgraduate programs designed to provide comprehensive theoretical knowledge and practical skills.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <Card key={index} className="flex flex-col overflow-hidden border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
              <div className="relative h-48 sm:h-56 w-full overflow-hidden">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1 text-xs font-semibold rounded-full">
                  {course.focus}
                </div>
              </div>
              
              <CardHeader className="flex-1 pb-4">
                <CardTitle className="text-xl sm:text-2xl mb-2">{course.title}</CardTitle>
                <CardDescription className="text-sm sm:text-base leading-relaxed">
                  {course.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pb-6">
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{course.intake}</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="pt-0">
                <Button className="w-full rounded-full group" variant="default">
                  View Program Details
                  <GraduationCap className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
