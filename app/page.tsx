import Link from "next/link";
import { CheckCircle2, ChevronRight, Monitor, ShoppingCart, Search, TrendingUp, ShieldCheck, ArrowRight, Zap, Rocket, Star, Users2, Trophy, ArrowUpRight } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-24 bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center bg-gradient-to-b from-blue-50/30 to-white">
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[800px] h-[800px] bg-blue-100/30 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[600px] h-[600px] bg-indigo-100/30 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-black text-[10px] uppercase tracking-widest mb-6">
                Brisbane's Premier Digital Agency
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-5xl font-black tracking-tighter mb-4 text-gray-900 leading-[1.1]">
                Smart Digital Solutions for <br />
                <span className="text-blue-600">Ambitious Brands</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-500 mb-8 leading-tight font-medium max-w-xl mx-auto lg:mx-0">
                We build fast, secure, and SEO-friendly websites that attract customers and increase sales for Brisbane businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/contact" className="group flex items-center justify-center px-10 py-4 text-sm font-black uppercase tracking-widest text-white bg-blue-600 rounded-full hover:bg-gray-900 transition-all shadow-xl shadow-blue-600/20">
                  Start Your Project
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/portfolio" className="flex items-center justify-center px-10 py-4 text-sm font-black uppercase tracking-widest text-gray-900 bg-white border-2 border-gray-100 rounded-full hover:border-blue-600 hover:text-blue-600 transition-all">
                  View Our Work
                </Link>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative rounded-[3rem] overflow-hidden shadow-2xl z-10 border-[6px] border-white">
                <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" alt="Agency team" className="w-full h-[500px] object-cover" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl z-20 border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 bg-green-50 text-green-600 flex items-center justify-center rounded-2xl font-bold">
                  <Trophy size={24} />
                </div>
                <div>
                  <div className="text-xl font-black text-gray-900">100+</div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Successful Projects</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teal Quick Bar */}
      <section className="bg-[#28A9E0] py-6 shadow-lg relative z-20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Web Design", desc: "Expert web designers in Brisbane" },
              { title: "SEO", desc: "SEO strategies that rank higher" },
              { title: "Apps", desc: "Custom mobile & web applications" },
              { title: "Support", desc: "Keep your website up-to-date" }
            ].map((box, i) => (
              <div key={i} className="text-center group text-white border-r border-white/10 last:border-0">
                <div className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-90">{box.title}</div>
                <div className="text-[11px] font-medium mb-3 opacity-70 hidden md:block">{box.desc}</div>
                <Link href="/services" className="inline-block px-4 py-1.5 border border-white/30 text-[9px] font-black uppercase tracking-widest hover:bg-white hover:text-[#28A9E0] transition-all rounded-sm">
                  Find Out Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - New Content */}
      <section className="py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-5xl font-black text-blue-600 mb-2 tracking-tighter">15+</div>
              <div className="text-sm font-black uppercase tracking-widest text-gray-900">Years Experience</div>
            </div>
            <div>
              <div className="text-5xl font-black text-blue-600 mb-2 tracking-tighter">500+</div>
              <div className="text-sm font-black uppercase tracking-widest text-gray-900">Happy Clients</div>
            </div>
            <div>
              <div className="text-5xl font-black text-blue-600 mb-2 tracking-tighter">99%</div>
              <div className="text-sm font-black uppercase tracking-widest text-gray-900">Client Retention</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&q=80&w=800" alt="Office working" className="w-full h-[500px] object-cover" />
              </div>
              <div className="absolute top-10 -right-10 w-40 h-40 bg-blue-600/5 rounded-full blur-3xl"></div>
            </div>
            <div>
              <div className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs mb-4 flex items-center gap-2">
                <span className="w-6 h-0.5 bg-blue-600 block"></span> About Oz Web Solutions
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter mb-6 leading-tight">
                Your Trusted Digital <span className="text-blue-600">Growth Partner</span>
              </h2>
              <p className="text-lg text-gray-500 font-medium leading-tight mb-8">
                Since 2024, Oz Web Solutions has been helping Brisbane businesses dominate the digital space with high-performance websites and strategic marketing.
              </p>
              <div className="space-y-4 mb-10">
                {[
                  "Result-Driven Website Strategies",
                  "Expert SEO and Organic Growth",
                  "Dedicated ongoing technical support"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-gray-900 font-bold">
                    <CheckCircle2 className="text-blue-600" size={20} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="group text-sm font-black text-gray-900 uppercase tracking-widest inline-flex items-center border-b-2 border-gray-900 pb-1 hover:text-blue-600 hover:border-blue-600 transition-colors">
                Learn more about us <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs mb-4">Our Expertise</div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter">Everything you need to <span className="text-blue-600">succeed online</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Monitor size={28} />, title: "Web Design", desc: "Custom websites built for conversion." },
              { icon: <Search size={28} />, title: "SEO Strategy", desc: "Rank #1 on Google for your services." },
              { icon: <Zap size={28} />, title: "App Dev", desc: "Modern web and mobile applications." },
              { icon: <ShieldCheck size={28} />, title: "Maintenance", desc: "24/7 security and speed monitoring." }
            ].map((item, i) => (
              <div key={i} className="p-10 bg-[#F8F9FA] rounded-[2.5rem] border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-600/5 transition-all group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <h3 className="text-xl font-black mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-500 font-medium leading-tight mb-6">{item.desc}</p>
                <Link href="/services" className="text-[10px] font-black uppercase tracking-widest text-blue-600 flex items-center gap-2 group-hover:gap-3 transition-all">
                  View Service <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process Section - New Content */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 relative z-10">
          <div className="text-center mb-16">
            <div className="text-blue-400 font-black uppercase tracking-[0.2em] text-xs mb-4">Our Workflow</div>
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter leading-tight">Simple process, <span className="text-blue-400">Superior results</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "01", title: "Strategy", desc: "We analyze your business and competitors to build a winning plan." },
              { step: "02", title: "Design & Dev", desc: "Our team creates a custom design that represents your brand perfectly." },
              { step: "03", title: "Launch & Grow", desc: "We launch your site and start the marketing campaigns to drive traffic." }
            ].map((p, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-black text-white/5 absolute -top-8 -left-4 z-0">{p.step}</div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-black mb-4 tracking-tight">{p.title}</h3>
                  <p className="text-gray-400 font-medium leading-tight">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - New Content */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs mb-4">Client Feedback</div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter mb-8 leading-tight">What our clients <br /> say about us</h2>
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-xl font-bold text-gray-900 mb-8 italic">"Oz Web Solutions transformed our business. Our online sales increased by 200% within the first 3 months of launching our new site."</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center font-black text-blue-600">JD</div>
                <div>
                  <div className="font-black text-gray-900">John Doe</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">CEO, Brisbane Tech</div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
                <div className="text-blue-600 font-black text-3xl mb-2">4.9/5</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">Google Rating</div>
              </div>
              <div className="bg-gray-50 p-8 rounded-[2rem] border border-gray-100">
                <div className="text-blue-600 font-black text-3xl mb-2">100%</div>
                <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">On-Time Delivery</div>
              </div>
              <div className="col-span-2 bg-blue-600 p-8 rounded-[2rem] text-white">
                <h4 className="text-xl font-black mb-2 tracking-tight">Need similar results?</h4>
                <p className="text-white/80 font-medium mb-6">Let's discuss your project goals today.</p>
                <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest bg-gray-900 text-white px-6 py-3 rounded-full hover:bg-white hover:text-gray-900 transition-all">
                  Get Free Audit <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects - New Grid */}
      <section className="py-24 bg-[#F8F9FA]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-end mb-12">
            <div>
              <div className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs mb-4">Our Work</div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter">Recent Success <span className="text-blue-600">Stories</span></h2>
            </div>
            <Link href="/portfolio" className="hidden md:flex items-center gap-2 text-sm font-black uppercase tracking-widest text-gray-900 hover:text-blue-600 transition-all">
              View All Projects <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group relative rounded-[2.5rem] overflow-hidden shadow-xl aspect-video">
              <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" alt="Project 1" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <div className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-80">E-Commerce</div>
                <h3 className="text-2xl font-black tracking-tight"> Brisbane Retail Brand</h3>
              </div>
            </div>
            <div className="group relative rounded-[2.5rem] overflow-hidden shadow-xl aspect-video">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" alt="Project 2" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent opacity-80"></div>
              <div className="absolute bottom-8 left-8 text-white">
                <div className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-80">Web System</div>
                <h3 className="text-2xl font-black tracking-tight">Corporate Dashboard</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section - New Content */}
      <section className="py-24 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <div className="text-blue-600 font-black uppercase tracking-[0.2em] text-xs mb-4">Our Technology Stack</div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter mb-16">Built with the <span className="text-blue-600">World's Best</span> Tech</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {["React", "Next.js", "Node.js", "Shopify", "Wordpress", "Tailwind"].map((tech, i) => (
              <div key={i} className="p-8 bg-[#F8F9FA] rounded-[2rem] border border-gray-100 flex flex-col items-center justify-center grayscale hover:grayscale-0 transition-all group">
                <div className="font-black text-gray-400 group-hover:text-blue-600 transition-colors uppercase tracking-widest text-xs">{tech}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#F59E0B] py-24 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center text-white relative z-10">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-8 leading-none">Ready to Grow Your <br /> Business Online?</h2>
          <p className="text-xl font-bold opacity-90 mb-12 max-w-2xl mx-auto tracking-tight">
            Contact Oz Web Solutions today and let's create a powerful digital presence for your brand.
          </p>
          <Link href="/contact" className="inline-flex items-center justify-center bg-gray-900 shadow-2xl text-white px-12 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white hover:text-gray-900 transition-all text-sm">
            Let's Talk Business
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
