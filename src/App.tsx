import { motion } from "motion/react";
import { Anchor, Info, MapPin, Phone, Plane, Ship, Bus, Car, Hotel, Utensils, Ticket, Check } from "lucide-react";

export default function App() {
  const destinations = [
    {
      title: "Ti Top Island",
      description: "Home to a beautiful crescent-shaped beach and panoramic views of the bay from above.",
      icon: <MapPin className="w-6 h-6 text-emerald-500" />
    },
    {
      title: "Sung Sot Cave",
      description: "One of the largest and most beautiful caves in Ha Long Bay with shimmering stalactites.",
      icon: <Info className="w-6 h-6 text-blue-500" />
    },
    {
      title: "Cua Van Fishing Village",
      description: "Explore the simple river life of local fishermen in the heart of the heritage site.",
      icon: <Anchor className="w-6 h-6 text-amber-500" />
    }
  ];

  const guideInfo = [
    {
      title: "Transportation",
      icon: <Plane className="w-5 h-5" />,
      items: [
        { label: "Seaplane", desc: "View the bay from above (premium experience)." },
        { label: "Cruise/Boat", desc: "The most popular way to visit the bay." },
        { label: "Electric Car", desc: "Convenient for moving within the Bai Chay area." },
        { label: "Kayaking", desc: "Explore small caves on your own." }
      ]
    },
    {
      title: "Accommodation",
      icon: <Hotel className="w-5 h-5" />,
      items: [
        { label: "Overnight Cruise", desc: "Sleep in the middle of the bay (Heritage, Orchid...)." },
        { label: "Luxury Resort", desc: "Vinpearl Reu Island, Sun World." },
        { label: "Homestay", desc: "In Hon Gai area for a local experience." },
        { label: "Bai Chay Hotel", desc: "Variety from 3-star to 5-star." }
      ]
    },
    {
      title: "Must-try Food",
      icon: <Utensils className="w-5 h-5" />,
      items: [
        { label: "Ha Long Grilled Squid", desc: "Served with white sticky rice or steamed rice rolls." },
        { label: "Sipunculus Nudus", desc: "A rare specialty of the Quang Ninh sea." },
        { label: "Mantis Shrimp Noodle", desc: "Rich flavor of the sea." },
        { label: "Horseshoe Crab", desc: "Prepared into many attractive dishes." }
      ]
    },
    {
      title: "Activities",
      icon: <Ticket className="w-5 h-5" />,
      items: [
        { label: "Sun World Ha Long", desc: "Water park and Queen Cable Car." },
        { label: "Bai Tho Mountain", desc: "Panoramic view of the city (if permitted)." },
        { label: "Quang Ninh Museum", desc: "The \"Black Pearl\" by the bay." },
        { label: "Bai Chay Beach", desc: "Immerse yourself in the cool water." }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="text-2xl font-serif font-bold tracking-tight text-white">Ha Long</div>
          <div className="hidden md:flex items-center space-x-8">
            {["Home", "About", "Guide", "Destinations", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-white/80 hover:text-white transition-colors uppercase tracking-widest"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Header / Hero */}
      <header
        id="home"
        className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=2070"
            alt="Ha Long Bay"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Decorations */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          <div className="absolute top-[15%] right-[10%] animate-float text-4xl">👒</div>
          <div className="absolute top-[15%] left-[10%] animate-float-delayed text-4xl">🇻🇳</div>
          <div className="absolute bottom-[10%] left-[5%] font-serif text-2xl text-white/80 italic">Quang Ninh</div>
          
          <div className="absolute top-10 animate-fly-plane text-3xl">
            <Plane className="text-white fill-white/20" />
          </div>
          <div className="absolute bottom-[5%] right-[10%] animate-float-boat text-5xl">
            <Ship className="text-white fill-white/20" />
          </div>
          <div className="absolute bottom-[15%] left-[20%] animate-drive text-3xl">
            <Bus className="text-white fill-white/20" />
          </div>
          <div className="absolute bottom-[15%] left-[25%] animate-drive-delayed text-2xl">
            <Car className="text-white fill-white/20" />
          </div>
        </div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-20 px-6"
        >
          <h1 className="text-6xl md:text-9xl font-serif font-bold text-white mb-4 tracking-tighter">
            Ha Long Bay
          </h1>
          <p className="text-xl md:text-2xl text-white/90 font-light tracking-wide max-w-2xl mx-auto">
            UNESCO World Natural Heritage Site
          </p>
          <p className="mt-4 text-lg text-white/60 italic font-light">
            Explore the beauty of Vietnam's most iconic destination
          </p>
          
          <motion.a
            href="#about"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 inline-flex items-center px-8 py-4 bg-emerald-600 text-white rounded-full font-medium tracking-wide hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/20"
          >
            Explore Now
          </motion.a>
        </motion.div>
      </header>

      {/* About Section */}
      <section id="about" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-emerald-600 font-bold mb-4">About</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8 leading-tight">
              A Natural Wonder <br /> in the Heart of Vietnam
            </h3>
            <p className="text-lg text-stone-600 leading-relaxed mb-8">
              Ha Long Bay is a small bay in the western part of the Gulf of Tonkin in the Northeast sea area of Vietnam. 
              With thousands of magnificent limestone islands, this is a must-visit destination for any traveler.
              Each island and cave carries its own unique legendary story.
            </p>
            <div className="flex items-center space-x-4 text-stone-500">
              <Phone className="w-5 h-5" />
              <span className="font-medium">24/7 Support: +84 123 456 789</span>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1552074284-5e88ef1aef18?auto=format&fit=crop&q=80&w=1000"
              alt="Ha Long Landscape"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Travel Guide Section */}
      <section id="guide" className="py-24 px-6 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-emerald-600 font-bold mb-4">Travel Guide</h2>
            <h3 className="text-4xl font-serif font-bold">Useful information for your trip</h3>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {guideInfo.map((box, idx) => (
              <motion.div
                key={box.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-stone-50 p-8 border-l-4 border-sky-500 rounded-r-2xl shadow-sm hover:shadow-md transition-shadow"
              >
                <h4 className="text-xl font-bold mb-6 text-orange-600 flex items-center gap-3">
                  {box.icon}
                  {box.title}
                </h4>
                <ul className="space-y-4">
                  {box.items.map((item, i) => (
                    <li key={i} className="relative pl-6 text-sm leading-relaxed">
                      <Check className="w-4 h-4 text-green-600 absolute left-0 top-0.5" />
                      <strong className="block text-stone-900">{item.label}:</strong>
                      <span className="text-stone-500">{item.desc}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section id="destinations" className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm uppercase tracking-[0.3em] text-emerald-600 font-bold mb-4">Destinations</h2>
            <h3 className="text-4xl font-serif font-bold">Popular Landmarks</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {destinations.map((dest, idx) => (
              <motion.div
                key={dest.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white p-10 rounded-3xl shadow-sm border border-stone-200 transition-all hover:shadow-xl hover:border-emerald-100"
              >
                <div className="mb-6 bg-stone-50 w-12 h-12 rounded-2xl flex items-center justify-center">
                  {dest.icon}
                </div>
                <h4 className="text-2xl font-serif font-bold mb-4">{dest.title}</h4>
                <p className="text-stone-600 leading-relaxed">
                  {dest.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-stone-900 text-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div>
            <h5 className="text-2xl font-serif font-bold mb-6">Ha Long Bay</h5>
            <p className="text-stone-400 leading-relaxed">
              Explore the endless beauty of the world natural wonder. 
              Your journey starts here.
            </p>
          </div>
          <div>
            <h6 className="text-sm uppercase tracking-widest font-bold mb-6 text-emerald-500">Links</h6>
            <ul className="space-y-4 text-stone-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#guide" className="hover:text-white transition-colors">Guide</a></li>
              <li><a href="#destinations" className="hover:text-white transition-colors">Destinations</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-sm uppercase tracking-widest font-bold mb-6 text-emerald-500">Newsletter</h6>
            <p className="text-stone-400 mb-6">Subscribe to receive the latest offers and updates.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your Email"
                className="bg-stone-800 border-none rounded-l-full px-6 py-3 w-full focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <button className="bg-emerald-600 px-6 py-3 rounded-r-full hover:bg-emerald-500 transition-colors">
                Send
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/10 text-center text-stone-500 text-sm">
          <p>&copy; 2026 www.vinhhalong.vn. All rights reserved. Design by Gemini.</p>
        </div>
      </footer>
    </div>
  );
}
