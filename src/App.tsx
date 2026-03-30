import { motion } from "motion/react";
import { Phone, Star, CheckCircle, Shield, Clock, MapPin, Mail, Menu, X, ArrowRight, Thermometer, Wind, Droplets } from "lucide-react";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-md py-3" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-hvac-blue rounded-lg flex items-center justify-center">
            <Wind className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-bold tracking-tight ${isScrolled ? "text-hvac-dark" : "text-white"}`}>
            ARCTIC<span className="text-blue-400">FLOW</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Services", "About", "Reviews", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`font-medium transition-colors hover:text-blue-400 ${isScrolled ? "text-hvac-dark" : "text-white"}`}
            >
              {item}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-hvac-blue text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/20"
          >
            Book Now
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? "text-hvac-dark" : "text-white"} /> : <Menu className={isScrolled ? "text-hvac-dark" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-white shadow-xl py-6 px-6 flex flex-col gap-4 md:hidden"
        >
          {["Services", "About", "Reviews", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-hvac-dark text-lg font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-hvac-blue text-white text-center py-3 rounded-xl font-bold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Book Consultation
          </a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=2070"
          alt="Modern Living Space"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-hvac-dark/60 via-hvac-dark/40 to-hvac-dark/80"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-1.5 bg-blue-500/20 backdrop-blur-md border border-blue-400/30 text-blue-300 rounded-full text-sm font-bold tracking-wider uppercase mb-6">
            Mastery in Climate Control
          </span>
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Pristine Comfort, <br />
            <span className="text-blue-400">Professional Mastery.</span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-lg">
            Experience premium HVAC solutions designed for the modern home. From high-tech installations to emergency repairs, we ensure your environment is always perfect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#booking"
              className="group bg-hvac-blue text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-900/40"
            >
              Schedule Service
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+1555000000"
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full text-lg font-bold flex items-center justify-center gap-2 hover:bg-white/20 transition-all"
            >
              <Phone className="w-5 h-5" />
              (555) 000-0000
            </a>
          </div>
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 w-full bg-white/5 backdrop-blur-xl border-t border-white/10 py-8 hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {[
            { label: "Years Experience", value: "25+" },
            { label: "Certified Technicians", value: "40+" },
            { label: "Happy Customers", value: "12k+" },
            { label: "Emergency Response", value: "24/7" },
          ].map((stat, i) => (
            <div key={i} className="flex flex-col">
              <span className="text-3xl font-bold text-white">{stat.value}</span>
              <span className="text-sm text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "AC Installation",
      desc: "High-efficiency cooling systems tailored to your home's unique layout and needs.",
      icon: <Wind className="w-8 h-8" />,
      img: "https://images.unsplash.com/photo-1581094288338-2314dddb7ecb?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Heating Solutions",
      desc: "Advanced furnace and heat pump services to keep your family warm through the harshest winters.",
      icon: <Thermometer className="w-8 h-8" />,
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Air Quality",
      desc: "State-of-the-art filtration and purification systems for a healthier living environment.",
      icon: <Droplets className="w-8 h-8" />,
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-hvac-dark mb-4">Our Expertise</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We combine decades of experience with the latest technology to provide unmatched HVAC services.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="group relative h-[450px] rounded-3xl overflow-hidden shadow-2xl"
            >
              <img src={s.img} alt={s.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-linear-to-t from-hvac-dark via-hvac-dark/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="w-14 h-14 bg-hvac-blue rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{s.title}</h3>
                <p className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {s.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { name: "Sarah Johnson", text: "Incredible service! They arrived within 30 minutes for an emergency repair. Highly professional.", rating: 5 },
    { name: "Michael Chen", text: "The installation was seamless. Our energy bills have dropped by 20% thanks to their high-efficiency unit.", rating: 5 },
    { name: "Emily Davis", text: "Best HVAC company in the city. Honest pricing and very knowledgeable technicians.", rating: 5 },
  ];

  return (
    <section id="reviews" className="py-24 bg-hvac-dark text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">Trusted by Thousands</h2>
            <div className="flex items-center gap-2 text-yellow-400">
              <div className="flex">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="text-white font-bold">4.9/5 based on 1,200+ Google Reviews</span>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-6 mb-2" />
            <p className="text-sm text-slate-400">Verified Customer Feedback</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white/5 p-8 rounded-3xl border border-white/10 relative"
            >
              <div className="flex gap-1 mb-4 text-yellow-400">
                {[...Array(r.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-lg text-slate-300 italic mb-6">"{r.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center font-bold">
                  {r.name[0]}
                </div>
                <span className="font-bold">{r.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingForm = () => {
  return (
    <section id="booking" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-hvac-dark mb-6">Ready for Perfect Comfort?</h2>
            <p className="text-xl text-slate-600 mb-8">
              Fill out the form below to schedule a consultation or service call. Our team will get back to you within 2 hours.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: <CheckCircle className="text-green-500" />, text: "Free On-Site Estimates" },
                { icon: <Shield className="text-blue-500" />, text: "Fully Licensed & Insured" },
                { icon: <Clock className="text-orange-500" />, text: "Same-Day Service Available" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 text-lg font-medium text-hvac-dark">
                  {item.icon}
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 p-8 md:p-12 rounded-[40px] shadow-2xl border border-slate-200">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                  <input type="text" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-hvac-blue outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Phone Number</label>
                  <input type="tel" className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-hvac-blue outline-none transition-all" placeholder="(555) 000-0000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Service Type</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-hvac-blue outline-none transition-all appearance-none">
                  <option>AC Repair</option>
                  <option>Heating Installation</option>
                  <option>Maintenance Checkup</option>
                  <option>Air Quality Consultation</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Message</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-white border border-slate-200 focus:ring-2 focus:ring-hvac-blue outline-none transition-all" placeholder="Tell us about your needs..."></textarea>
              </div>
              <button className="w-full bg-hvac-blue text-white py-5 rounded-2xl text-xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20">
                Book Service Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-hvac-dark text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <Wind className="text-blue-400 w-8 h-8" />
              <span className="text-3xl font-bold tracking-tight">
                ARCTIC<span className="text-blue-400">FLOW</span>
              </span>
            </div>
            <p className="text-slate-400 text-lg max-w-md mb-8 leading-relaxed">
              Leading the industry in premium climate control solutions. We provide professional HVAC services with a focus on efficiency, reliability, and customer satisfaction.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center hover:bg-hvac-blue transition-colors cursor-pointer border border-white/10">
                  <Star className="w-5 h-5" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              {["Services", "About Us", "Reviews", "Emergency Service", "Privacy Policy"].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-blue-400 transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Contact Info</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="text-blue-400 w-6 h-6 shrink-0" />
                <span className="text-slate-400">123 Comfort Way, <br />Climate City, ST 12345</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="text-blue-400 w-6 h-6 shrink-0" />
                <span className="text-slate-400">(555) 000-0000</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="text-blue-400 w-6 h-6 shrink-0" />
                <span className="text-slate-400">service@arcticflow.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© 2026 Arctic Flow HVAC. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const EmergencyButton = () => {
  return (
    <motion.a
      href="tel:+1555000000"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-[100] bg-hvac-accent text-white p-4 md:px-8 md:py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold text-lg group"
    >
      <div className="relative">
        <Phone className="w-6 h-6" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping"></span>
      </div>
      <span className="hidden md:inline">Emergency Call</span>
    </motion.a>
  );
};

export default function App() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <Services />
      <Reviews />
      <BookingForm />
      <Footer />
      <EmergencyButton />
    </div>
  );
}
