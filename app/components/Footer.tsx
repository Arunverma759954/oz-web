import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, ArrowUpRight, Send } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#0a0a1a] pt-20 pb-10 relative overflow-hidden">
            {/* Subtle Glow Effects */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
                {/* Top Section: Newsletter & Brand */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 pb-16 border-b border-white/5">
                    <div>
                        <h2 className="text-4xl font-black text-white mb-6 tracking-tighter">
                            Let's create something <br />
                            <span className="text-blue-500">extraordinary</span> together.
                        </h2>
                        <Link href="/contact" className="inline-flex items-center gap-3 text-xl font-bold text-white border-b-2 border-white pb-1 hover:text-blue-400 hover:border-blue-400 transition-all group">
                            Start a conversation <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[2rem] border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4 tracking-tight">Stay updated with digital trends</h3>
                        <p className="text-gray-400 mb-8 font-medium">Get our monthly newsletter on how to grow your business online.</p>
                        <div className="relative">
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full bg-white/10 border border-white/10 rounded-full px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all font-medium text-white placeholder:text-gray-500"
                            />
                            <button className="absolute right-2 top-2 bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-white hover:text-blue-600 transition-colors">
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Middle Section: Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 py-16">
                    <div className="lg:col-span-1">
                        <Link href="/" className="inline-block mb-8">
                            <span className="text-2xl font-black tracking-tighter text-white">
                                OZ<span className="text-blue-500">WEB</span>
                            </span>
                        </Link>
                        <p className="text-gray-400 leading-tight font-medium mb-8">
                            Premium digital solutions for ambitious brands. We're a Brisbane-based agency focused on design, performance, and results.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 border border-white/5"><Linkedin size={18} /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 border border-white/5"><Twitter size={18} /></a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1 border border-white/5"><Instagram size={18} /></a>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-blue-500 mb-8">Services</h3>
                        <ul className="space-y-4 font-bold text-white/80">
                            <li><Link href="/services" className="hover:text-blue-500 transition-colors">Web Development</Link></li>
                            <li><Link href="/services" className="hover:text-blue-500 transition-colors">E-Commerce</Link></li>
                            <li><Link href="/services" className="hover:text-blue-500 transition-colors">SEO Strategy</Link></li>
                            <li><Link href="/services" className="hover:text-blue-500 transition-colors">Digital Marketing</Link></li>
                            <li><Link href="/services" className="hover:text-blue-500 transition-colors">Maintenance</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-blue-500 mb-8">Company</h3>
                        <ul className="space-y-4 font-bold text-white/80">
                            <li><Link href="/about" className="hover:text-blue-500 transition-colors">About Us</Link></li>
                            <li><Link href="/portfolio" className="hover:text-blue-500 transition-colors">Our Work</Link></li>
                            <li><Link href="/contact" className="hover:text-blue-500 transition-colors">Contact</Link></li>
                            <li><Link href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-blue-500 transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-xs font-black uppercase tracking-widest text-blue-500 mb-8">Connect</h3>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <MapPin className="text-blue-500 shrink-0" size={20} />
                                <span className="text-sm font-bold text-white/80">Brisbane, QLD, Australia</span>
                            </li>
                            <li className="flex gap-4">
                                <Mail className="text-blue-500 shrink-0" size={20} />
                                <a href="mailto:info@ozwebsolutions.com" className="text-sm font-bold text-white/80 hover:text-blue-500 transition-colors">info@ozwebsolutions.com</a>
                            </li>
                            <li className="flex gap-4">
                                <Phone className="text-blue-500 shrink-0" size={20} />
                                <span className="text-sm font-bold text-white/80">+61 XXX XXX XXX</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs font-bold uppercase tracking-widest text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Oz Web Solutions. All rights reserved.</p>
                    <div className="mt-4 md:mt-0">
                        Design & Built by <span className="text-white">Oz Web Solutions</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
