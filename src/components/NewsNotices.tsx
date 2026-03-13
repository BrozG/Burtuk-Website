import { CalendarDays, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const notices = [
  {
    date: "15 Oct, 2026",
    title: "End Semester Examination Schedule",
    description: "The schedule for the upcoming odd semester examinations has been published.",
    urgent: true,
  },
  {
    date: "10 Oct, 2026",
    title: "Admission Merit List - Phase 2",
    description: "The second merit list for undergraduate admissions is now available on the portal.",
    urgent: false,
  },
  {
    date: "05 Oct, 2026",
    title: "Cultural Fest 'Spandan' Registration",
    description: "Registrations are open for all college students for the annual cultural fest.",
    urgent: false,
  },
  {
    date: "01 Oct, 2026",
    title: "Library Book Renewal Notice",
    description: "All students must clear their library dues before the commencement of exams.",
    urgent: true,
  },
];

export function NewsNotices() {
  return (
    <section className="py-20 bg-muted/40 relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent inline-block mb-2">
              News & Notices
            </h2>
            <p className="text-muted-foreground">Stay updated with the latest college announcements.</p>
          </div>
          <Button variant="outline" className="rounded-full">
            View All Notices
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {notices.map((notice, index) => (
            <Card key={index} className={`transition-all hover:-translate-y-1 hover:shadow-lg ${notice.urgent ? 'border-primary/50' : ''}`}>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className={`p-3 rounded-xl flex-shrink-0 ${notice.urgent ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-muted-foreground">{notice.date}</span>
                  <CardTitle className="text-lg leading-tight mt-1 group-hover:text-primary transition-colors">
                    {notice.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                  {notice.description}
                </p>
                <div className="flex items-center justify-between">
                  {notice.urgent && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded-full">
                      <AlertCircle className="w-3 h-3" /> Important
                    </span>
                  )}
                  <Button variant="link" className={`p-0 h-auto text-sm ${!notice.urgent && 'ml-auto'}`}>
                    Read Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
