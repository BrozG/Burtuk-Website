"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Menu, X, GraduationCap, Facebook, Youtube, ChevronDown } from "lucide-react";
import { navigationData } from "@/data/navigation";

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [openMobile, setOpenMobile] = React.useState<string | null>(null);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const navRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node))
        setOpenDropdown(null);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const topRow = navigationData.slice(0, 6);
  const bottomRow = navigationData.slice(6);

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        {/* Top bar */}
        <div className="hidden md:block bg-slate-900 py-1.5 px-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <span className="text-slate-400 text-[11px] tracking-wide">
              Sikkim Government College, Burtuk — Est. 1954
            </span>
            <div className="flex gap-4 items-center">
              {[{ icon: <Facebook size={13} />, label: "Facebook" },
              { icon: <XIcon />, label: "X" },
              { icon: <Youtube size={13} />, label: "YouTube" }].map(({ icon, label }) => (
                <a key={label} href="#" aria-label={label} className="text-slate-400 hover:text-amber-400 transition-colors">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Main nav */}
        <nav
          ref={navRef}
          className={`bg-white border-b border-slate-100 transition-shadow ${scrolled ? "shadow-md" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0">
              <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 overflow-hidden border border-slate-200">
                <Image
                  src="/images/logo.jpg"
                  alt="SGC Burtuk Logo"
                  width={56}
                  height={56}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl leading-tight text-slate-900 tracking-tight text-nowrap">SGC Burtuk</span>
                <span className="hidden lg:block text-[11px] text-slate-400 tracking-widest uppercase text-nowrap">Sikkim Government College</span>
              </div>
            </Link>

            {/* Desktop nav links - Two Rows */}
            <div className="hidden lg:flex flex-col flex-1 items-center justify-center gap-1">
              {/* Top Row */}
              <div className="flex items-center justify-center gap-0">
                {topRow.map((item) =>
                  item.items ? (
                    <div key={item.title} className="relative">
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.title ? null : item.title)}
                        className={`flex items-center gap-0.5 px-3 py-1.5 text-[14px] font-semibold rounded-md transition-colors whitespace-nowrap
                          ${openDropdown === item.title ? "text-slate-900 bg-slate-100" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}
                      >
                        {item.title}
                        <ChevronDown size={12} className={`transition-transform shrink-0 ${openDropdown === item.title ? "rotate-180" : ""}`} />
                      </button>
                      {openDropdown === item.title && (
                        <div className="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 min-w-[220px] bg-white border border-slate-100 rounded-xl shadow-xl overflow-hidden z-50">
                          {item.items.map((sub) => (
                            <Link
                              key={sub.title}
                              href={sub.href || "#"}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2.5 text-[14px] text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-l-2 border-transparent hover:border-amber-400 transition-all"
                            >
                              {sub.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.title}
                      href={item.href || "#"}
                      className="px-3 py-1.5 text-[14px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
                    >
                      {item.title}
                    </Link>
                  )
                )}
              </div>
              {/* Bottom Row */}
              <div className="flex items-center justify-center gap-0">
                {bottomRow.map((item) =>
                  item.items ? (
                    <div key={item.title} className="relative">
                      <button
                        onClick={() => setOpenDropdown(openDropdown === item.title ? null : item.title)}
                        className={`flex items-center gap-0.5 px-3 py-1.5 text-[14px] font-semibold rounded-md transition-colors whitespace-nowrap
                          ${openDropdown === item.title ? "text-slate-900 bg-slate-100" : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"}`}
                      >
                        {item.title}
                        <ChevronDown size={12} className={`transition-transform shrink-0 ${openDropdown === item.title ? "rotate-180" : ""}`} />
                      </button>
                      {openDropdown === item.title && (
                        <div className="absolute top-[calc(100%+6px)] left-1/2 -translate-x-1/2 min-w-[220px] bg-white border border-slate-100 rounded-xl shadow-xl overflow-hidden z-50">
                          {item.items.map((sub) => (
                            <Link
                              key={sub.title}
                              href={sub.href || "#"}
                              onClick={() => setOpenDropdown(null)}
                              className="block px-4 py-2.5 text-[14px] text-slate-600 hover:text-slate-900 hover:bg-slate-50 border-l-2 border-transparent hover:border-amber-400 transition-all"
                            >
                              {sub.title}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.title}
                      href={item.href || "#"}
                      className="px-3 py-1.5 text-[14px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap"
                    >
                      {item.title}
                    </Link>
                  )
                )}
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="hidden lg:flex w-9 h-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-colors"
              >
                <Search size={15} />
              </button>
              <Link
                href="/apply"
                className="hidden sm:inline-flex items-center h-9 px-4 bg-slate-900 text-white text-[13px] font-semibold rounded-lg hover:bg-slate-800 transition-colors"
              >
                Apply Now
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <Menu size={18} />
              </button>
            </div>
          </div>

          {/* Search bar */}
          {searchOpen && (
            <div className="border-t border-slate-100 px-6 py-3 flex items-center gap-3 bg-white">
              <Search size={16} className="text-slate-400 shrink-0" />
              <input
                autoFocus
                placeholder="Search courses, departments, notices…"
                className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 outline-none bg-transparent"
              />
              <button onClick={() => setSearchOpen(false)} className="text-slate-400 hover:text-slate-700 transition-colors">
                <X size={16} />
              </button>
            </div>
          )}
        </nav>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <div className={`fixed top-0 right-0 h-dvh w-[min(360px,100vw)] bg-white z-[70] flex flex-col transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 shrink-0">
          <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
              <GraduationCap size={16} className="text-amber-400" />
            </div>
            <span className="font-bold text-slate-900">SGC Burtuk</span>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 text-slate-500">
            <X size={16} />
          </button>
        </div>

        {/* Search */}
        <div className="px-5 py-3 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5 bg-slate-50 rounded-xl px-3.5 py-2.5">
            <Search size={14} className="text-slate-400 shrink-0" />
            <input placeholder="Search…" className="flex-1 text-sm bg-transparent outline-none text-slate-900 placeholder:text-slate-400" />
          </div>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto py-2">
          {navigationData.map((item) =>
            item.items ? (
              <div key={item.title}>
                <button
                  onClick={() => setOpenMobile(openMobile === item.title ? null : item.title)}
                  className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {item.title}
                  <ChevronDown size={14} className={`text-slate-400 transition-transform ${openMobile === item.title ? "rotate-180" : ""}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-200 bg-slate-50/70 ${openMobile === item.title ? "max-h-96" : "max-h-0"}`}>
                  {item.items.map((sub) => (
                    <Link
                      key={sub.title}
                      href={sub.href || "#"}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2.5 pl-8 pr-5 py-2.5 text-[13px] text-slate-600 hover:text-slate-900 border-l-2 border-transparent hover:border-amber-400 transition-colors"
                    >
                      <span className="w-1 h-1 rounded-full bg-amber-400 shrink-0" />
                      {sub.title}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.title}
                href={item.href || "#"}
                onClick={() => setMobileOpen(false)}
                className="block px-5 py-3.5 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
              >
                {item.title}
              </Link>
            )
          )}
        </nav>

        {/* Footer */}
        <div className="px-5 py-5 border-t border-slate-100 shrink-0 space-y-3">
          <Link
            href="/apply"
            onClick={() => setMobileOpen(false)}
            className="block w-full text-center py-3 bg-slate-900 text-white text-sm font-semibold rounded-xl hover:bg-slate-800 transition-colors"
          >
            Apply Now →
          </Link>
          <div className="flex justify-center gap-5">
            {[{ icon: <Facebook size={16} />, label: "Facebook" },
            { icon: <XIcon />, label: "X" },
            { icon: <Youtube size={16} />, label: "YouTube" }].map(({ icon, label }) => (
              <a key={label} href="#" aria-label={label} className="text-slate-400 hover:text-slate-700 transition-colors">
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
