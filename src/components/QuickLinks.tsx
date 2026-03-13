import Link from "next/link";
import { GraduationCap, BookOpen, Calendar, Bell, Library, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const quickLinks = [
  {
    title: "Admissions",
    icon: GraduationCap,
    href: "/admission/guidelines",
    description: "Apply for undergraduate programs",
  },
  {
    title: "Courses",
    icon: BookOpen,
    href: "/academics/courses",
    description: "Explore our academic offerings",
  },
  {
    title: "Academic Calendar",
    icon: Calendar,
    href: "/academics/calendar",
    description: "Important dates and schedules",
  },
  {
    title: "Notices",
    icon: Bell,
    href: "/notices",
    description: "Latest announcements and updates",
  },
  {
    title: "Library",
    icon: Library,
    href: "/academics/library",
    description: "Access our digital resources",
  },
  {
    title: "Student Portal",
    icon: Users,
    href: "/student-portal",
    description: "Login to student dashboard",
  },
];

export function QuickLinks() {
  return (
    <section className="py-16 bg-muted/50 w-full">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-2">Quick Links</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Access important resources and portals quickly
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {quickLinks.map((link) => (
            <Link key={link.title} href={link.href}>
              <Card className="group h-full transition-all hover:shadow-md hover:border-primary/50 relative overflow-hidden bg-card">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-6 flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                    <link.icon className="h-6 w-6" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-semibold text-lg text-card-foreground group-hover:text-primary transition-colors">
                      {link.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {link.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
