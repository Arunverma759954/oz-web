import { Monitor, ShoppingCart, Search, TrendingUp, ShieldCheck, ArrowRight, CheckCircle, Zap, Code, BarChart, Settings } from "lucide-react";
import Link from "next/link";

export default function Services() {
    const services = [
        {
            title: "Website Development",
            description: "We create modern, responsive, and SEO-optimized websites that represent your brand professionally and convert visitors into customers.",
            icon: <Monitor size={40} />,
            list: ["Business & Corporate Websites", "High-Converting Landing Pages", "Custom Web Applications", "CMS Integration"],
            image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200",
            bg: "bg-white",
            text: "text-gray-900",
            descColor: "text-gray-500"
        },
        {
            title: "E-Commerce Development",
            description: "Launch your online store with a secure, scalable, and beautifully designed e-commerce solution with focus on conversions.",
            icon: <ShoppingCart size={40} />,
            list: ["Online Store Development", "Custom Payment Gateway", "Inventory & Product Management", "Optimized Checkout"],
            image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=1200",
            bg: "bg-[#28A9E0]",
            text: "text-white",
            descColor: "text-white/80"
        },
        {
            title: "Search Engine Optimization",
            description: "Improve your website visibility on search engines and attract high-intent potential customers with our data-driven strategies.",
            icon: <Search size={40} />,
            list: ["Comprehensive On-Page SEO", "Technical SEO Audits", "Local SEO & Google Business", "Keyword Research"],
            image: "https://images.unsplash.com/photo-1572177812156-58036aae439c?auto=format&fit=crop&q=80&w=1200",
            bg: "bg-white",
            text: "text-gray-900",
            descColor: "text-gray-500"
        },
        {
            title: "Digital Marketing",
            description: "Reach your exact target audience with highly effective, ROI-focused digital marketing campaigns that drive results.",
            icon: <TrendingUp size={40} />,
            list: ["Social Media & Ads", "Google Ads (PPC)", "Content Marketing Strategy", "Lead Generation"],
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200",
            bg: "bg-[#F8F9FA]",
            text: "text-gray-900",
            descColor: "text-gray-400"
        }
    ];

    return (
        <div className="bg-white min-h-screen pt-24">
            {/* Premium Header - Gray Reference Style */}
            <div className="bg-[#F8F9FA] py-24 mb-0">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
                    <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-4">Expert Solutions</div>
                    <h1 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 tracking-tighter leading-none">
                        How We Help You <span className="text-blue-600">Grow</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto font-medium leading-tight">
                        Comprehensive digital solutions tailored to elevate your brand, attract more customers, and substantially increase your revenue.
                    </p>
                </div>
            </div>

            {/* Services Sections */}
            <div>
                {services.map((service, index) => (
                    <section key={index} className={`py-24 ${service.bg} ${service.text}`}>
                        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                            <div className={`flex flex-col lg:flex-row gap-20 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                                <div className="flex-1">
                                    <div className="text-blue-600 mb-6 drop-shadow-sm">
                                        {service.icon}
                                    </div>
                                    <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tighter leading-tight">{service.title}</h2>
                                    <p className={`text-xl font-medium mb-10 leading-tight ${service.descColor}`}>
                                        {service.description}
                                    </p>
                                    <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 border-t ${service.text === 'text-white' ? 'border-white/10' : 'border-gray-100'} pt-8`}>
                                        {service.list.map((item, i) => (
                                            <div key={i} className="flex items-center gap-3 font-bold">
                                                <CheckCircle className="text-blue-600 shrink-0" size={18} />
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex-1 relative group">
                                    <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-700">
                                        <img src={service.image} alt={service.title} className="w-full h-[500px] object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            {/* Custom Support Banner - Light Gray */}
            <section className="py-24 bg-[#F8F9FA]">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 tracking-tighter leading-tight italic">
                                Website Maintenance <br /> & Technical Support
                            </h2>
                            <p className="text-xl text-gray-400 font-medium leading-tight mb-8">
                                We don't just build and leave. We maintain, update, and support your digital growth indefinitely.
                            </p>
                            <div className="space-y-4">
                                {[
                                    { icon: <ShieldCheck />, text: "24/7 Monitoring" },
                                    { icon: <Zap />, text: "Speed Checks" },
                                    { icon: <Code />, text: "Regular Updates" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 font-bold">
                                        <span className="text-blue-600">{item.icon}</span> {item.text}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-gray-100">
                                <h3 className="text-2xl font-black mb-6 tracking-tight">Need a custom plan?</h3>
                                <p className="text-gray-400 font-medium mb-8">Tell us your specific needs and our team will build a tailored solution just for you.</p>
                                <Link href="/contact" className="block w-full text-center py-5 bg-blue-600 text-white font-black uppercase tracking-widest rounded-full hover:bg-gray-900 transition-all shadow-xl shadow-blue-600/20">
                                    Contact Experts
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom Orange Banner */}
            <section className="bg-[#F59E0B] py-20">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 leading-none">
                        Ready to launch your project?
                    </h2>
                    <p className="text-xl font-bold opacity-90 mb-10">We're here to help you dominate the Brisbane digital landscape.</p>
                    <Link href="/contact" className="inline-flex items-center justify-center px-10 py-4 bg-gray-900 text-white font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-gray-900 transition-all shadow-2xl">
                        Start Today <ArrowRight size={20} className="ml-2" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
