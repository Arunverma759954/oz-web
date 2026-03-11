import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layout, ExternalLink, Globe } from "lucide-react";

export default function Portfolio() {
    const categories = [
        { name: "Business Website Development", slug: "business" },
        { name: "E-Commerce Stores", slug: "ecommerce" },
        { name: "SEO Projects", slug: "seo" },
        { name: "Digital Marketing Campaigns", slug: "marketing" },
        { name: "Landing Page Designs", slug: "landing" }
    ];

    return (
        <div className="bg-white min-h-screen pt-24 pb-12">
            {/* Premium Header Banner - Teal Reference Style */}
            <div className="bg-[#28A9E0] py-24 mb-0 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center text-white">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white font-black text-[10px] uppercase tracking-widest mb-6">
                        <Layout size={14} /> Our Selected Work
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-none">
                        Driven by <span className="underline decoration-white/30">Design</span>, <br /> Focused on Results.
                    </h1>
                    <p className="text-xl opacity-80 max-w-3xl mx-auto font-medium leading-tight">
                        Explore our successful projects across various industries. From startups to enterprises, we help brands dominate the digital landscape.
                    </p>
                </div>
            </div>

            {/* Project Filter Area - Light Gray */}
            <div className="bg-[#F8F9FA] py-8 mb-12 border-b border-gray-100">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                    <div className="flex flex-wrap justify-center gap-4">
                        <button className="px-6 py-2 bg-blue-600 text-white font-black uppercase tracking-widest text-[10px] rounded-full">All Projects</button>
                        {categories.map((cat, i) => (
                            <button key={i} className="px-6 py-2 bg-white text-gray-400 border border-gray-200 font-black uppercase tracking-widest text-[10px] rounded-full hover:border-blue-600 hover:text-blue-600 transition-all">
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Project Grid - Clean White */}
            <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12 mb-24">
                    {categories.map((cat, index) => (
                        <div key={index} className="group relative">
                            <div className="relative rounded-[3rem] overflow-hidden bg-gray-100 h-[500px] shadow-2xl transition-all duration-700 hover:shadow-blue-600/10">
                                <img
                                    src={`https://images.unsplash.com/photo-${1500000000000 + index * 1000000}?auto=format&fit=crop&q=80&w=1200`}
                                    alt={cat.name}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-60"></div>

                                {/* Hover Info Overlay */}
                                <div className="absolute bottom-10 left-10 text-white">
                                    <div className="text-xs font-black uppercase tracking-widest mb-2 opacity-80">Portfolio Case Study</div>
                                    <h3 className="text-3xl font-black mb-4 tracking-tighter">{cat.name}</h3>
                                    <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-3 bg-white text-gray-900 rounded-full font-black uppercase tracking-widest text-xs hover:bg-blue-600 hover:text-white transition-all">
                                        View Case Study <ArrowRight size={14} />
                                    </Link>
                                </div>

                                <div className="absolute top-10 right-10">
                                    <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 transform scale-0 group-hover:scale-100 transition-transform duration-500">
                                        <Globe size={24} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Orange Project CTA */}
                <div className="max-w-5xl mx-auto mb-20">
                    <div className="bg-[#F59E0B] rounded-[3rem] p-16 md:p-24 text-center text-white relative overflow-hidden shadow-2xl shadow-orange-900/20">
                        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-none">Got a big idea? <br /> Let's make it live.</h2>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/contact" className="px-12 py-5 bg-gray-900 text-white font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-gray-900 transition-all text-sm">
                                Get a Free Quote
                            </Link>
                            <Link href="/portfolio" className="px-12 py-5 bg-white/20 backdrop-blur-md border border-white/30 text-white font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-gray-900 transition-all text-sm">
                                View More Projects
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
