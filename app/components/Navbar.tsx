"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' }
  ];

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-500 ${isScrolled
        ? "py-3 bg-white/90 backdrop-blur-xl shadow-lg border-b border-gray-100"
        : "py-5 bg-transparent"
      }`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-16">

          {/* Logo Area */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gray-900 rounded-lg flex items-center justify-center text-white font-black text-xl group-hover:bg-blue-600 transition-colors duration-300">
                O
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-600 rounded-sm transform group-hover:rotate-45 transition-transform duration-500"></div>
            </div>
            <span className={`text-2xl font-black tracking-tighter ${isScrolled ? "text-gray-900" : "text-gray-900"} transition-colors`}>
              OZ<span className="text-blue-600">WEB</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`px-5 py-2 text-sm font-bold tracking-wide uppercase transition-all duration-300 rounded-full relative group
                    ${isActive ? "text-blue-600" : "text-gray-600 hover:text-blue-600"}
                  `}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></span>
                  )}
                </Link>
              );
            })}

            <div className="ml-8">
              <Link href="/contact" className="inline-flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-full text-sm font-black uppercase tracking-widest hover:bg-blue-600 hover:shadow-xl hover:shadow-blue-600/20 transition-all duration-300 transform hover:-translate-y-0.5">
                Let's Talk <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-gray-900 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 transition-transform duration-500 lg:hidden ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <div className="space-y-6">
            {navLinks.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className="block text-4xl font-black text-gray-900 hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-12 inline-block text-2xl font-black text-blue-600 underline underline-offset-8"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Started
            </Link>
          </div>
          <div className="mt-auto border-t border-gray-100 pt-8 text-gray-500 font-medium">
            <p className="mb-2">Brisbane, Australia</p>
            <p>info@ozwebsolutions.com</p>
          </div>
        </div>
      </div>
    </nav>
  );
}
