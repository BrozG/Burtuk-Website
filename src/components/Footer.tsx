import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 z-10 shrink-0 mb-6">
              <div className="bg-primary/20 p-2 rounded-full">
                <GraduationCap className="h-8 w-8 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-tight text-white">
                  SGC Burtuk
                </span>
                <span className="text-xs text-slate-400">
                  Sikkim Government College
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed mb-8 max-w-sm text-balance">
              Empowering minds, shaping futures. A premier institution dedicated to academic excellence and holistic development in the heart of Sikkim.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/about/idp" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/academics/courses" className="hover:text-primary transition-colors">Academics</Link></li>
              <li><Link href="/admission/prospectus" className="hover:text-primary transition-colors">Admissions</Link></li>
              <li><Link href="/student-life/sports" className="hover:text-primary transition-colors">Student Life</Link></li>
              <li><Link href="/research/rdc" className="hover:text-primary transition-colors">Research</Link></li>
              <li><Link href="/alumni" className="hover:text-primary transition-colors">Alumni</Link></li>
              <li><Link href="/information-center/notices" className="hover:text-primary transition-colors">Circular & Notices</Link></li>
            </ul>
          </div>

          {/* Academics & Administration */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Explore</h3>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/academics/departments" className="hover:text-primary transition-colors">Departments</Link></li>
              <li><Link href="/academics/faculties" className="hover:text-primary transition-colors">Faculties</Link></li>
              <li><Link href="/administration/principal" className="hover:text-primary transition-colors">Administration</Link></li>
              <li><Link href="/academics/calendar" className="hover:text-primary transition-colors">Academic Calendar</Link></li>
              <li><Link href="/admission/fee-refund" className="hover:text-primary transition-colors">Fee Structure</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Us</h3>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="leading-relaxed">Sikkim Government College, Burtuk, Gangtok, Sikkim 737101</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 03592 201122</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>sgcburtuk@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Sikkim Government College Burtuk. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
