import { motion } from "motion/react";
import { 
  Mic, 
  Calculator, 
  BookOpen, 
  ShoppingBag, 
  ChevronRight, 
  Menu,
  X,
  Instagram,
  Twitter,
  Facebook,
  ArrowRight
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-maskan-bg/80 backdrop-blur-md border-b border-maskan-brown/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link to="/" className="text-3xl font-serif italic font-bold text-maskan-brown">Maskan</Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-maskan-brown/80 hover:text-maskan-brown transition-colors">Funktioner</a>
            <Link to="/details" className="text-maskan-brown/80 hover:text-maskan-brown transition-colors">Hur det funkar</Link>
            <a href="#about" className="text-maskan-brown/80 hover:text-maskan-brown transition-colors">Om oss</a>
            <button className="bg-maskan-brown text-white px-6 py-2.5 rounded-full font-medium hover:opacity-90 transition-opacity">
              Ladda ner
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-maskan-brown p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-maskan-bg border-b border-maskan-brown/10 px-4 pt-2 pb-6 space-y-4"
        >
          <a href="#features" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Funktioner</a>
          <Link to="/details" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Hur det funkar</Link>
          <a href="#about" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Om oss</a>
          <button className="w-full bg-maskan-brown text-white px-6 py-3 rounded-full font-medium">
            Ladda ner
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section className="pt-32 pb-20 px-4 overflow-hidden">
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-7xl font-serif leading-tight mb-6">
          Din digitala <br />
          <span className="italic">stickkompis.</span>
        </h1>
        <p className="text-xl text-maskan-brown/70 mb-10 max-w-lg leading-relaxed">
          Maskan samlar allt du behöver för ditt nästa projekt. Från röststyrda varvräknare till en levande marknadsplats för mönster.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-maskan-brown text-white px-8 py-4 rounded-full text-lg font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-maskan-brown/20">
            Kom igång gratis <ChevronRight size={20} />
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative flex justify-center items-center"
      >
        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-maskan-beige/40 rounded-full blur-3xl" />
      </motion.div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    {
      icon: <BookOpen className="text-maskan-brown" />,
      title: "Interaktiv Projektlogg",
      description: "Håll koll på alla dina projekt, garnval och anteckningar på ett och samma ställe."
    },
    {
      icon: <Mic className="text-maskan-brown" />,
      title: "Röststyrd Varvräknare",
      description: "Säg 'nästa varv' för att räkna utan att släppa stickorna. Enkelt och hands-free."
    },
    {
      icon: <Calculator className="text-maskan-brown" />,
      title: "Smart Garnkalkylator",
      description: "Räkna ut exakt hur mycket garn du behöver för ditt nästa mästerverk."
    },
    {
      icon: <ShoppingBag className="text-maskan-brown" />,
      title: "Mönstermarknad",
      description: "Upptäck och köp unika mönster från designers över hela världen."
    }
  ];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Allt för din stickning</h2>
          <p className="text-xl text-maskan-brown/60 max-w-2xl mx-auto">
            Vi har byggt verktygen så att du kan fokusera på det roliga – att skapa.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-[2.5rem] bg-maskan-bg border border-maskan-brown/5 hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4">{feature.title}</h3>
              <p className="text-maskan-brown/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => (
  <section id="how-it-works" className="py-24 bg-maskan-bg">
    <div className="max-w-7xl mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
          <div className="space-y-12">
            {[
              {
                step: "01",
                title: "Hitta ditt nästa projekt",
                desc: "Bläddra i vår marknadsplats eller ladda upp dina egna mönster som PDF."
              },
              {
                step: "02",
                title: "Starta din logg",
                desc: "Lägg till garn, stickstorlek och sätt upp dina mål för projektet."
              },
              {
                step: "03",
                title: "Sticka med flyt",
                desc: "Använd röststyrningen för att hålla koll på varven medan du lyssnar på din favoritpodd."
              }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-6">
                <span className="text-4xl font-serif italic text-maskan-brown/20">{item.step}</span>
                <div>
                  <h3 className="text-2xl font-serif mb-2">{item.title}</h3>
                  <p className="text-maskan-brown/60 text-lg">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16">
            <Link 
              to="/details" 
              className="inline-flex items-center gap-2 text-maskan-brown font-bold text-lg hover:gap-4 transition-all group"
            >
              Läs mer om hur det fungerar på djupet <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="text-4xl md:text-5xl font-serif mb-8">Stickning har aldrig varit smartare</h2>
          <p className="text-xl text-maskan-brown/60 mb-12">
            Maskan är designad för att vara osynlig när du stickar, men oumbärlig när du behöver den.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const AboutUs = () => (
  <section id="about" className="py-24 bg-maskan-bg overflow-hidden">
    <div className="max-w-7xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-serif mb-8">Skapad av stickare, för stickare</h2>
        <div className="space-y-6 text-lg text-maskan-brown/70 leading-relaxed">
          <p>
            Maskan föddes ur en frustration över borttappade anteckningar, trasiga varvräknare och garnnystan som aldrig räckte till. Vi ville skapa den digitala följeslagare vi själva saknade.
          </p>
          <p>
            Vår vision är att förena den uråldriga traditionen av hantverk med modern teknik. Vi tror att rätt verktyg kan göra skapandet ännu mer lustfyllt och meditativt.
          </p>
          <p>
            Idag är Maskan mer än bara en app – det är en plats där passionerade hantverkare möts, inspireras och växer tillsammans.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-maskan-bg pt-20 pb-10 border-t border-maskan-brown/5">
    <div className="max-w-7xl mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
        <div>
          <span className="text-4xl font-serif italic font-bold text-maskan-brown mb-6 block">Maskan</span>
          <p className="text-lg text-maskan-brown/60 max-w-sm">
            Vi skapar framtidens verktyg för hantverkare. Följ med på vår resa.
          </p>
        </div>
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-maskan-brown hover:bg-maskan-brown hover:text-white transition-all">
            <Instagram size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-maskan-brown hover:bg-maskan-brown hover:text-white transition-all">
            <Twitter size={20} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-maskan-brown hover:bg-maskan-brown hover:text-white transition-all">
            <Facebook size={20} />
          </a>
        </div>
      </div>
      <div className="pt-10 border-t border-maskan-brown/5 flex flex-col md:flex-row justify-between items-center gap-6 text-maskan-brown/40 text-sm">
        <div className="flex gap-8">
          <a href="#" className="hover:text-maskan-brown transition-colors">Privacy</a>
          <a href="#" className="hover:text-maskan-brown transition-colors">Terms</a>
          <a href="#" className="hover:text-maskan-brown transition-colors">Security</a>
        </div>
        <div>
          © 2026 Maskan. Alla rättigheter förbehållna.
        </div>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        
        {/* App Screenshots Section */}
        <section className="py-24 bg-maskan-beige">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-serif mb-6">Designad för stickare</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {[
                { title: "Mitt Bibliotek", img: "https://lh3.googleusercontent.com/d/15RdZVOkCNstTW_ai7onin84xMWWJiWQ1" },
                { title: "Dashboard", img: "https://lh3.googleusercontent.com/d/1749pLr-xVVcboyf6RLCwoN4ptQUyxCO5" },
                { title: "Statistik", img: "https://lh3.googleusercontent.com/d/1L7WcwcwxBLLJ1YU_74a57GuL2fU4d7J1" }
              ].map((screen, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ y: -20 }}
                  className="rounded-[3rem] overflow-hidden shadow-2xl border-4 border-maskan-brown w-fit mx-auto"
                >
                  <img src={screen.img} alt={screen.title} className="max-w-full h-auto block" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <AboutUs />

        {/* CTA Section */}
        <section className="py-24 px-4">
          <div className="max-w-5xl mx-auto bg-maskan-brown rounded-[4rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-serif mb-8">Redo att börja sticka?</h2>
              <p className="text-xl text-white/70 mb-12 max-w-xl mx-auto">
                Gå med i tusentals andra hantverkare och ta din stickning till nästa nivå med Maskan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-maskan-brown px-10 py-5 rounded-full text-xl font-bold hover:bg-maskan-beige transition-all">
                  Ladda ner för iOS
                </button>
                <button className="bg-transparent border-2 border-white/20 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-white/10 transition-all">
                  Ladda ner för Android
                </button>
              </div>
            </div>
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
