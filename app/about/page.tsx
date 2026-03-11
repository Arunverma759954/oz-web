import { CheckCircle2, TrendingUp, Users, Target, ShieldCheck, ArrowRight, Zap, Trophy } from "lucide-react";
import Link from "next/link";

export default function About() {
    return (
        <div className="bg-white min-h-screen pt-24 pb-12">
            {/* Premium Header Banner - Light Blue */}
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 pt-20 pb-12 text-center relative overflow-hidden bg-gradient-to-b from-blue-50/50 to-white rounded-[3rem]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-tr from-blue-100/30 to-indigo-100/20 rounded-full blur-[100px] -z-10"></div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-black text-[10px] uppercase tracking-widest mb-4">
                    Established 2024 • Brisbane Based
                </div>
                <h1 className="text-4xl md:text-5xl font-black mb-3 text-gray-900 tracking-tighter leading-none">
                    Behind <span className="text-blue-600">Oz Web Solutions</span>
                </h1>
                <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto font-medium leading-tight">
                    Your trusted digital partner dedicated to establishing strong, results-driven online presences for businesses worldwide.
                </p>
            </div>

            {/* Who We Are - Clean White */}
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24 bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="relative group">
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl z-10 transition-all duration-700">
                            <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200" alt="Team meeting" className="w-full h-[600px] object-cover" />
                        </div>
                        <div className="absolute -bottom-8 -left-8 bg-blue-600 text-white p-8 rounded-3xl shadow-2xl z-20 border-4 border-white animate-bounce-slow">
                            <div className="text-4xl font-black mb-1">100%</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Success Rate</div>
                        </div>
                    </div>

                    <div>
                        <div className="text-xs font-black uppercase tracking-widest text-[#28A9E0] mb-4">Who We Are</div>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 leading-none tracking-tighter">Small team. <br /> <span className="text-blue-600">Big Impact.</span></h2>
                        <p className="text-xl text-gray-500 mb-6 leading-tight font-medium">
                            Oz Web Solutions is a leading web development and digital marketing agency based in Brisbane, Australia. Our core mission is to help businesses establish an unshakable online presence through innovative design and smart development.
                        </p>
                        <p className="text-lg text-gray-400 mb-10 leading-tight font-medium">
                            We work tirelessly with startups and enterprise companies to architect digital platforms and campaigns that drive absolute, measurable business growth.
                        </p>
                        <div className="grid grid-cols-2 gap-6 mb-12">
                            <div className="flex flex-col gap-2">
                                <div className="text-3xl font-black text-gray-900 leading-none">50+</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Projects Done</div>
                            </div>
                            <div className="flex flex-col gap-2">
                                <div className="text-3xl font-black text-gray-900 leading-none">24/7</div>
                                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Expert Support</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mission Bar - Teal Reference Style */}
            <section className="bg-[#28A9E0] py-20 relative overflow-hidden">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10 text-center text-white">
                    <div className="text-xs font-black uppercase tracking-widest mb-4 opacity-80">Our Philosophy</div>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-12 leading-none">
                        Our Vision & <span className="underline decoration-white/30">Mission</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-12 rounded-[2.5rem] text-left">
                            <Target size={40} className="mb-6 opacity-80" />
                            <h3 className="text-2xl font-black mb-4 tracking-tight">The Vision</h3>
                            <p className="text-lg opacity-80 font-medium leading-tight">To become the most trusted digital partner for businesses looking to grow exponentially in the modern online world.</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-12 rounded-[2.5rem] text-left">
                            <TrendingUp size={40} className="mb-6 opacity-80" />
                            <h3 className="text-2xl font-black mb-4 tracking-tight">The Mission</h3>
                            <p className="text-lg opacity-80 font-medium leading-tight">To deliver innovative, reliable, and affordable digital solutions that attract customers and increase revenue.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values - Deep Dark */}
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-24">
                <div className="bg-gray-900 p-16 md:p-24 rounded-[3.5rem] text-center relative overflow-hidden shadow-2xl">
                    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px] pointer-events-none"></div>

                    <h2 className="text-4xl md:text-5xl font-black mb-4 text-white leading-tight tracking-tighter">Our Core Values</h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-16 font-medium">The foundational principles that guide every line of code we write.</p>

                    <div className="flex flex-wrap justify-center gap-4">
                        {[
                            { label: "Innovation", icon: <Zap size={20} /> },
                            { label: "Quality", icon: <ShieldCheck size={20} /> },
                            { label: "Trust", icon: <ShieldCheck size={20} /> },
                            { label: "Success", icon: <Trophy size={20} /> },
                        ].map((value, i) => (
                            <div key={i} className="flex items-center gap-3 bg-white/5 backdrop-blur-md border border-white/10 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest text-white hover:bg-white hover:text-gray-900 transition-all duration-300">
                                {value.icon} {value.label}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Orange CTA - High Visibility */}
            <section className="py-12">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                    <div className="bg-[#F59E0B] rounded-[3rem] p-16 md:p-24 text-center text-white relative overflow-hidden">
                        <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-none">Ready to work with <br /> the best in Brisbane?</h2>
                        <Link href="/contact" className="inline-flex items-center justify-center px-12 py-5 bg-gray-900 text-white text-lg font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-gray-900 transition-all">
                            Let's Talk <ArrowRight className="ml-2" size={24} />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
