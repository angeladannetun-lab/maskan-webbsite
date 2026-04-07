import { motion } from "motion/react";
import { 
  ArrowLeft, 
  CheckCircle2, 
  User, 
  Palette, 
  Zap, 
  Shield, 
  Smartphone, 
  Globe,
  Mic
} from "lucide-react";
import { Link } from "react-router-dom";

const DetailsPage = () => {
  return (
    <div className="min-h-screen bg-maskan-bg text-maskan-brown font-sans">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-maskan-brown/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-maskan-brown hover:opacity-70 transition-opacity">
            <ArrowLeft size={20} />
            <span className="font-medium">Tillbaka till start</span>
          </Link>
          <span className="text-2xl font-serif italic font-bold">Maskan</span>
          <div className="w-24" /> {/* Spacer */}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-serif mb-8 text-center">Hur Maskan fungerar</h1>
          <p className="text-xl text-maskan-brown/70 text-center mb-16 leading-relaxed">
            Vi har skapat ett ekosystem där hantverk möter teknik. Här går vi igenom hur plattformen är uppbyggd och hur du får ut det mesta av din upplevelse.
          </p>
        </motion.div>

        {/* Step by Step Section */}
        <section className="mb-24">
          <h2 className="text-3xl font-serif mb-10 border-b border-maskan-brown/10 pb-4">Systemets uppbyggnad</h2>
          <div className="space-y-12">
            {[
              {
                title: "Digitalt Bibliotek",
                desc: "Varje användare får ett personligt bibliotek. Här lagras dina köpta mönster, dina egna uppladdningar och dina pågående projekt. Allt synkas i molnet så du kan växla mellan din telefon och surfplatta.",
                icon: <Smartphone className="text-maskan-brown" />
              },
              {
                title: "Interaktivt Gränssnitt",
                desc: "När du öppnar ett mönster i Maskan blir det interaktivt. Du kan markera var du är, ställa in varvräknare och lägga till anteckningar direkt på specifika delar av mönstret.",
                icon: <Zap className="text-maskan-brown" />
              },
              {
                title: "Röststyrningsmotorn",
                desc: "Vår AI-drivna röststyrning lyssnar efter specifika kommandon som 'nästa varv' eller 'repetera instruktion'. Detta gör att du kan hålla ögonen på stickningen och händerna på stickorna.",
                icon: <Mic className="text-maskan-brown" />
              }
            ].map((item, i) => (
              <div key={i} className="flex gap-8 items-start">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0 shadow-sm">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-serif mb-3">{item.title}</h3>
                  <p className="text-lg text-maskan-brown/70 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Profile Types Section */}
        <section className="mb-24">
          <h2 className="text-3xl font-serif mb-10 border-b border-maskan-brown/10 pb-4">Användarroller & Profiler</h2>
          <p className="text-lg text-maskan-brown/70 mb-10">
            Maskan erbjuder två olika typer av profiler beroende på hur du vill använda plattformen. Du kan enkelt växla mellan dem eller ha båda kopplade till samma konto.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Knitter Profile */}
            <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-maskan-brown/5">
              <div className="w-16 h-16 bg-maskan-beige rounded-2xl flex items-center justify-center mb-6">
                <User className="text-maskan-brown" size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-4">Stickaren</h3>
              <p className="text-maskan-brown/70 mb-6">
                För dig som älskar att skapa. Fokus ligger på verktyg som underlättar själva hantverket.
              </p>
              <ul className="space-y-3">
                {[
                  "Obegränsat antal projektloggar",
                  "Tillgång till röststyrd varvräknare",
                  "Köp och lagra mönster i biblioteket",
                  "Dela framsteg i communityt",
                  "Använd smarta kalkylatorer"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={16} className="text-maskan-green" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Designer Profile */}
            <div className="bg-maskan-brown p-8 rounded-[3rem] shadow-xl text-white">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                <Palette className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-serif mb-4">Designern</h3>
              <p className="text-white/70 mb-6">
                För dig som skapar mönster och vill nå ut till en global publik med interaktiva verktyg.
              </p>
              <ul className="space-y-3">
                {[
                  "Publicera interaktiva mönster",
                  "Sälj mönster på marknadsplatsen",
                  "Detaljerad försäljningsstatistik",
                  "Direktkontakt med dina kunder",
                  "Skydd mot piratkopiering"
                ].map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 size={16} className="text-white/40" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Permissions & Security */}
        <section className="bg-white p-12 rounded-[4rem] border border-maskan-brown/5">
          <div className="flex items-center gap-4 mb-8">
            <Shield className="text-maskan-brown" size={32} />
            <h2 className="text-3xl font-serif">Säkerhet & Rättigheter</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="font-bold mb-3">Dina data är dina</h4>
              <p className="text-maskan-brown/70">
                Vi säljer aldrig din data. Dina projektanteckningar och mönster är krypterade och endast tillgängliga för dig.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3">Upphovsrätt</h4>
              <p className="text-maskan-brown/70">
                Designers behåller 100% av rättigheterna till sina mönster. Maskan fungerar endast som en plattform för distribution och interaktion.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-24 text-center">
          <Link 
            to="/" 
            className="inline-block bg-maskan-brown text-white px-10 py-5 rounded-full text-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-maskan-brown/20"
          >
            Börja din resa idag
          </Link>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="py-12 border-t border-maskan-brown/10 text-center text-maskan-brown/40 text-sm">
        © 2026 Maskan. Alla rättigheter förbehållna.
      </footer>
    </div>
  );
};

export default DetailsPage;
