import { MapPin, Mail, Phone, Send, ArrowRight, Linkedin, Instagram, Twitter, Globe, Clock } from "lucide-react";
import Link from "next/link";

export default function Contact() {
    return (
        <div className="bg-white min-h-screen pt-24 pb-12">
            {/* Premium Header Banner - Light Beige Reference Style */}
            <div className="bg-[#F8F9FA] py-24 mb-0 relative overflow-hidden">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center relative">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-black text-[10px] uppercase tracking-widest mb-6">
                        <Clock size={14} /> Available 24/7
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 tracking-tighter leading-none">
                        Let's build something <br /> <span className="text-blue-600">extraordinary.</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium leading-tight">
                        Have a project in mind? We'd love to hear from you. Get in touch with our expert team and let’s discuss how we can help your business dominate online.
                    </p>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
                <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-gray-100">
                    <div className="grid grid-cols-1 lg:grid-cols-5 h-full">

                        {/* Contact Information Side - Deep Dark */}
                        <div className="lg:col-span-2 bg-gray-900 p-12 lg:p-20 text-white relative">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div>
                                    <h2 className="text-4xl font-black mb-8 tracking-tight">Contact <br /> Information</h2>
                                    <p className="text-gray-400 font-medium mb-16 text-lg">
                                        Reach out via our direct channels or visit our Brisbane office for a coffee.
                                    </p>

                                    <div className="space-y-10">
                                        <div className="flex items-start gap-6 group">
                                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 text-blue-500 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                                <MapPin size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">Brisbane HQ</h4>
                                                <p className="text-xl font-bold">Brisbane, QLD, Australia</p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-6 group">
                                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 text-blue-500 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                                <Mail size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">Email Support</h4>
                                                <a href="mailto:info@ozwebsolutions.com" className="text-xl font-bold hover:text-blue-500">info@ozwebsolutions.com</a>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-6 group">
                                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 text-blue-500 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                                <Phone size={24} />
                                            </div>
                                            <div>
                                                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">Call Today</h4>
                                                <a href="tel:+61XXXXXXXXX" className="text-xl font-bold hover:text-blue-500">+61 XXX XXX XXX</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-20 flex gap-4">
                                    <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-blue-600 transition-all"><Linkedin size={18} /></a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-blue-600 transition-all"><Instagram size={18} /></a>
                                    <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-blue-600 transition-all"><Twitter size={18} /></a>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form Side - Clean White */}
                        <div className="lg:col-span-3 p-12 lg:p-20">
                            <h3 className="text-3xl font-black text-gray-900 mb-2 tracking-tight leading-none">Send a Message</h3>
                            <p className="text-gray-400 mb-10 font-medium">Our senior team will get back to you within 24 hours.</p>

                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <input type="text" className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-blue-600 outline-none transition-all font-bold placeholder:text-gray-300" placeholder="Your Name" required />
                                    <input type="email" className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-blue-600 outline-none transition-all font-bold placeholder:text-gray-300" placeholder="Email Address" required />
                                </div>
                                <select className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-blue-600 outline-none transition-all font-bold text-gray-600 cursor-pointer appearance-none" required>
                                    <option value="" disabled selected>Service you're interested in</option>
                                    <option value="web">Web Development</option>
                                    <option value="seo">SEO Optimization</option>
                                    <option value="ecommerce">E-Commerce</option>
                                </select>
                                <textarea rows={5} className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 focus:bg-white focus:border-blue-600 outline-none transition-all font-bold placeholder:text-gray-300 resize-none" placeholder="Project Details" required></textarea>

                                <button type="button" className="group w-full py-5 bg-blue-600 text-white font-black uppercase tracking-widest rounded-full hover:bg-gray-900 transition-all shadow-xl shadow-blue-600/20 text-sm">
                                    Submit Request <Send size={16} className="inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Teal Bar - Branding */}
            <section className="bg-[#28A9E0] py-20">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center text-white">
                    <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-6 leading-none">Looking for Career <br /> Opportunities?</h2>
                    <p className="text-xl font-bold opacity-80 mb-10">We're always looking for Brisbane's top digital talent to join our growing team.</p>
                    <Link href="/about" className="px-10 py-4 border-2 border-white rounded-full font-black uppercase tracking-widest text-[10px] hover:bg-white hover:text-[#28A9E0] transition-all">
                        View Jobs
                    </Link>
                </div>
            </section>

            {/* Orange Area - Final Final CTA */}
            <section className="bg-[#F59E0B] py-20">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-10 text-white">
                    <div className="text-center md:text-left">
                        <h2 className="text-3xl font-black tracking-tighter mb-2 leading-none">Ready to start?</h2>
                        <p className="text-xl font-bold opacity-90 tracking-tight leading-none">Let's talk about your business growth today.</p>
                    </div>
                    <Link href="/contact" className="px-12 py-5 bg-gray-900 text-white font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-gray-900 transition-all shadow-2xl text-sm">
                        Schedule a Free Audit
                    </Link>
                </div>
            </section>
        </div>
    );
}
