import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle, 
  Send, 
  Trophy, 
  Star, 
  Activity, 
  Dumbbell, 
  Image as ImageIcon, 
  Instagram, 
  Youtube 
} from 'lucide-react';

// --- Shared Navbar ---
const Navbar = () => (
  <nav className="fixed w-full z-50 bg-black/90 border-b border-red-600/30 py-4 backdrop-blur-md">
    <div className="container mx-auto px-6 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Dumbbell className="text-red-600" size={28} />
        <h1 className="text-2xl font-black tracking-tighter text-red-600 italic uppercase">MK LION <span className="text-white">GYM</span></h1>
      </div>
      <ul className="hidden md:flex space-x-8 font-black uppercase text-[10px] tracking-[0.3em]">
        {['Home', 'Achievements', 'About', 'Plans', 'Contact'].map((item) => (
          <li key={item} className="text-gray-300 hover:text-red-600 cursor-pointer transition-all">
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
      <a href="#contact" className="bg-red-600 text-white px-6 py-2 font-black hover:bg-white hover:text-black transition-all transform -skew-x-12 uppercase text-xs">
        Join Now
      </a>
    </div>
  </nav>
);

// --- Home Section (Only Branding) ---
const Hero = () => (
  <section id="home" className="relative h-screen flex flex-col bg-black overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070" 
        alt="Gym Hardcore" 
        className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black"></div>
    </div>
    <div className="relative z-10 text-center text-white px-4 flex-grow flex flex-col justify-center items-center">
      <span className="text-red-600 font-black tracking-[0.5em] uppercase text-sm mb-4">EST. 2004 | MEERUT</span>
      <h2 className="text-7xl md:text-[10rem] font-black mb-4 tracking-tighter leading-none italic uppercase">
        MK <span className="text-red-600 font-outline-2 text-transparent">LION</span>
      </h2>
      <p className="text-sm md:text-lg mb-10 max-w-xl text-gray-400 font-bold uppercase tracking-[0.4em] italic">
        The Iron Paradise of Abulane.
      </p>
      <a href="#contact" className="bg-red-600 text-white px-12 py-5 font-black text-xl hover:bg-white hover:text-black transition-all transform -skew-x-6">
        GET STARTED
      </a>
    </div>
  </section>
);

// --- Achievements Section ---
const Achievements = () => {
  const galleryImages = [
    "https://images.unsplash.com/photo-1583454110551-21f2fa2adfcd?q=80&w=800",
    "https://images.unsplash.com/photo-1574673003875-4d909b02bb59?q=80&w=800",
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800",
    "https://images.unsplash.com/photo-1532029837206-aba2b76d0ee3?q=80&w=800",
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800",
    "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=800",
    "https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=800",
    "https://images.unsplash.com/photo-1550345332-09e3ac987658?q=80&w=800",
    "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800",
    "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=800"
  ];
  
  return (
    <section id="achievements" className="bg-neutral-900 py-32 text-white min-h-screen">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-6xl font-black italic tracking-tighter uppercase text-white">BATTLE <span className="text-red-600">HISTORY</span></h2>
          <p className="text-gray-500 font-black uppercase tracking-widest text-xs mt-2">Prizes, Wins, and Elite Transformations</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
            <div className="p-8 bg-black border-l-4 border-red-600">
                <Trophy className="text-red-600 mb-4" size={40} />
                <h3 className="text-2xl font-black uppercase italic">50+ WINS</h3>
                <p className="text-xs text-gray-500 uppercase font-bold">National & State Level Trophies</p>
            </div>
            <div className="p-8 bg-black border-l-4 border-red-600">
                <Star className="text-red-600 mb-4" size={40} />
                <h3 className="text-2xl font-black uppercase italic">20 YRS EXP</h3>
                <p className="text-xs text-gray-500 uppercase font-bold">Mastering the Art of Iron</p>
            </div>
            <div className="p-8 bg-black border-l-4 border-red-600">
                <Activity className="text-red-600 mb-4" size={40} />
                <h3 className="text-2xl font-black uppercase italic">100% RESULTS</h3>
                <p className="text-xs text-gray-500 uppercase font-bold">Guaranteed Client Transformations</p>
            </div>
        </div>

        <h3 className="text-xl font-black uppercase mb-8 text-red-600 tracking-widest">Gallery of Champions</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {galleryImages.map((src, i) => (
            <div key={i} className="aspect-[3/4] bg-black border border-neutral-800 flex flex-col items-center justify-center group hover:border-red-600 transition-all cursor-pointer overflow-hidden relative">
               <img src={src} alt="Achievement" className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-[10px] font-black text-red-600 uppercase tracking-widest italic">Winner {i+1}</span>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- About Section ---
const About = () => (
  <section id="about" className="bg-black py-32 text-white min-h-screen">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
        <div>
          <h2 className="text-5xl font-black mb-8 italic tracking-tighter uppercase leading-tight">THE <span className="text-red-600 font-outline-2 text-transparent">LION'S</span> DEN</h2>
          <p className="text-gray-400 text-lg mb-8 leading-relaxed italic">
            Located in the heart of Meerut, MK Lion Gym is equipped with professional-grade machinery and an atmosphere designed for those who take their training seriously.
          </p>
          <div className="grid grid-cols-2 gap-4">
             <div className="border border-neutral-800 p-4 font-black uppercase text-[10px] tracking-widest"><CheckCircle className="text-red-600 inline mr-2" size={14}/> Pro Equipment</div>
             <div className="border border-neutral-800 p-4 font-black uppercase text-[10px] tracking-widest"><CheckCircle className="text-red-600 inline mr-2" size={14}/> Best Environment</div>
          </div>
        </div>
        <div className="relative aspect-video overflow-hidden border-2 border-red-600/20 group">
            <img src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070" alt="Gym Interior" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-black uppercase tracking-tighter italic text-2xl">ESTABLISHED 2004</span>
            </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1 relative aspect-[4/5] overflow-hidden border-2 border-red-600 shadow-[20px_20px_0px_0px_rgba(220,38,38,0.3)] group">
            <img src="https://images.unsplash.com/photo-1605296867304-46ada0461118?q=80&w=800" alt="Mukim Khan" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
        </div>
        <div className="order-1 md:order-2">
          <span className="text-red-600 font-black uppercase text-xs tracking-[0.3em]">Head Coach</span>
          <h2 className="text-6xl font-black mb-6 italic tracking-tighter uppercase leading-none">MUKIM <br/>KHAN</h2>
          <p className="text-gray-300 mb-8 italic text-lg leading-relaxed">
            "After two decades in the iron game, I know what works. Skip the mistakes and get straight to the gains."
          </p>
          <ul className="space-y-4">
            <li className="flex items-center gap-4 text-xs font-black uppercase text-red-600 tracking-widest"><div className="w-4 h-[2px] bg-red-600"></div> Contest Preparation</li>
            <li className="flex items-center gap-4 text-xs font-black uppercase text-white tracking-widest"><div className="w-4 h-[2px] bg-red-600"></div> Nutrition Specialist</li>
            <li className="flex items-center gap-4 text-xs font-black uppercase text-white tracking-widest"><div className="w-4 h-[2px] bg-red-600"></div> Strength & Conditioning</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

// --- Plans Section ---
const Membership = () => {
  const plans = [
    { name: 'Base Plan', price: '1000', features: ['Full Gym Access', 'Diet Charts', 'Supplement Guide'] },
    { name: 'Personal Coaching', price: '5000', features: ['Dedicated Trainer', 'Elite Nutrition', 'Progress Tracking'], popular: true },
    { name: 'Elite Prep', price: '7000', features: ['Show Preparation', 'Posing Mastery', 'Peak Week Plan'] },
  ];

  return (
    <section id="plans" className="bg-neutral-900 py-32 text-white min-h-screen">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-6xl font-black mb-16 italic tracking-tighter uppercase text-white">CHOOSE YOUR <span className="text-red-600">LEVEL</span></h2>
        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((plan, i) => (
            <div key={i} className={`p-10 border-2 ${plan.popular ? 'border-red-600 bg-black scale-105' : 'border-neutral-800 bg-neutral-900/50'} transition-all`}>
              <h3 className="text-2xl font-black mb-6 uppercase italic tracking-widest">{plan.name}</h3>
              <div className="mb-10 font-black">
                <span className="text-6xl text-red-600">₹{plan.price}</span>
                <span className="text-gray-500 text-sm ml-2 italic">/mo</span>
              </div>
              <ul className="text-left space-y-5 mb-12">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-[10px] font-black uppercase tracking-widest text-gray-400">
                    <div className="w-1.5 h-1.5 bg-red-600"></div>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="w-full py-5 bg-red-600 text-white font-black hover:bg-white hover:text-black transition-all uppercase tracking-widest italic text-xs flex justify-center transform -skew-x-12">
                JOIN NOW
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Contact Section (Includes Info & Final Footer) ---
const ContactSection = () => (
  <section id="contact" className="bg-black pt-32 text-white min-h-screen flex flex-col">
    <div className="container mx-auto px-6 flex-grow flex flex-col justify-center items-center">
      <div className="max-w-4xl w-full grid md:grid-cols-2 border border-neutral-800 shadow-2xl overflow-hidden mb-20">
        <div className="p-12 bg-neutral-900 flex flex-col justify-center border-l-8 border-red-600">
            <h2 className="text-5xl font-black italic tracking-tighter uppercase mb-6 leading-none">JOIN THE <br/><span className="text-red-600 font-outline-2 text-transparent">PRIDE</span></h2>
            <p className="text-gray-500 font-black text-[10px] uppercase tracking-[0.2em] mb-10 leading-loose">The Iron is waiting for you in Abulane, Meerut.</p>
            <div className="space-y-6">
                <div className="flex items-center gap-4 text-xs font-black uppercase italic group"><MapPin className="text-red-600 group-hover:scale-110 transition-transform" size={20} /> Abulane, Meerut (Alpha Bakers)</div>
                <div className="flex items-center gap-4 text-xs font-black uppercase italic group"><Phone className="text-red-600 group-hover:scale-110 transition-transform" size={20} /> +91 9897377486</div>
                <div className="flex items-center gap-4 text-xs font-black uppercase italic group"><Mail className="text-red-600 group-hover:scale-110 transition-transform" size={20} /> mkgym@gmail.com</div>
            </div>
        </div>
        <div className="p-12 bg-black">
          <form className="space-y-6">
            <input type="text" placeholder="NAME" className="w-full bg-neutral-900 border-none p-4 text-xs font-black uppercase text-white focus:ring-1 focus:ring-red-600 outline-none" required />
            <input type="text" placeholder="NUMBER" className="w-full bg-neutral-900 border-none p-4 text-xs font-black uppercase text-white focus:ring-1 focus:ring-red-600 outline-none" required />
            <textarea placeholder="HOW CAN WE HELP?" rows="3" className="w-full bg-neutral-900 border-none p-4 text-xs font-black uppercase text-white focus:ring-1 focus:ring-red-600 outline-none" required></textarea>
            <button type="submit" className="w-full bg-red-600 text-white py-5 font-black flex items-center justify-center gap-3 hover:bg-white hover:text-black transition-all uppercase italic tracking-[0.2em] text-sm transform -skew-x-12">
              SEND MESSAGE <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
    
    <footer className="bg-neutral-950 py-10 border-t border-red-600/20 text-center">
      <div className="flex justify-center gap-8 mb-6">
        <Instagram className="text-gray-600 hover:text-red-600 cursor-pointer transition-colors" />
        <Youtube className="text-gray-600 hover:text-red-600 cursor-pointer transition-colors" />
      </div>
      <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.5em]">
        © {new Date().getFullYear()} MK LION GYM MEERUT | DESIGNED FOR ELITE RESULTS
      </p>
    </footer>
  </section>
);

// --- Main Entry ---
export default function App() {
  return (
    <div className="bg-black min-h-screen selection:bg-red-600 selection:text-white scroll-smooth font-sans">
      <Navbar />
      <Hero />
      <Achievements />
      <About />
      <Membership />
      <ContactSection />
    </div>
  );
}
