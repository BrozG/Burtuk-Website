import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const departments = [
  { name: "English", id: "english" },
  { name: "Nepali", id: "nepali" },
  { name: "Political Science", id: "political-science" },
  { name: "History", id: "history" },
  { name: "Sociology", id: "sociology" },
  { name: "Economics", id: "economics" },
  { name: "Education", id: "education" },
  { name: "Commerce", id: "commerce" },
];

export function Departments() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Academic Departments
            </h2>
            <p className="text-muted-foreground text-lg">
              Explore our diverse range of departments dedicated to fostering excellence in humanities, social sciences, and commerce.
            </p>
          </div>
          <Button variant="outline" className="shrink-0 h-10 px-6 rounded-full group hidden md:inline-flex">
            View All Departments
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept) => (
            <Link key={dept.id} href={`/academics/departments/${dept.id}`}>
              <Card className="group h-full hover:border-primary/40 hover:shadow-lg transition-all duration-300 bg-background overflow-hidden relative">
                {/* Decorative fade behind */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl transform group-hover:bg-primary/10 transition-colors" />
                
                <CardHeader className="pb-4 relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <BookOpenText className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                    Department of {dept.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <p className="text-sm text-muted-foreground mb-6">
                    Discover programs, faculty, and research in {dept.name}.
                  </p>
                  <div className="flex items-center text-primary text-sm font-semibold group-hover:gap-2 transition-all">
                    Explore
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-1 transition-all" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="w-full h-12 rounded-full group">
            View All Departments
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}
