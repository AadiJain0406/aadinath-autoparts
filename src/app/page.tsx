export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#EEEEEE] font-sans selection:bg-yellow-400 selection:text-black">
      
      {/* 1. HIGH-CONTRAST NAV */}
      <nav className="flex justify-between items-center px-6 py-4 border-b-4 border-yellow-400 bg-[#0A0A0A] sticky top-0 z-100">
        <div className="flex items-center gap-2">
          <div className="bg-yellow-400 text-black px-3 py-1 font-black text-2xl skew-x-[-10deg]">
            AA
          </div>
          <div className="text-xl font-black uppercase tracking-tighter text-white">
            AADINATH<span className="text-yellow-400">AUTOPARTS</span>
          </div>
        </div>
        <a href="tel:+919826903030" className="bg-yellow-400 text-black px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all border-2 border-yellow-400">
          Call: 98269 03030
        </a>
      </nav>

      {/* 2. DARK NEO-BRUTALIST HERO */}
      <section className="bg-[#111111] border-b-4 border-yellow-400 px-6 py-16 md:py-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <h2 className="bg-yellow-400 text-black inline-block px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] mb-6">
              Khandwa's Premier Moto-Hub
            </h2>
            <h1 className="text-[12vw] lg:text-[8vw] font-black leading-[0.8] tracking-tighter uppercase mb-8 text-white">
              PRECISION <br/> SPARES & <br/> 
              <span className="bg-yellow-400 text-black px-4 border-4 border-white inline-block mt-2 tracking-tight">MOTO DEPOT</span>
            </h1>
            <p className="text-xl font-bold max-w-lg leading-tight uppercase tracking-tight italic border-l-4 border-yellow-400 pl-4 text-gray-300">
              Precision engineering for the rider who demands perfection
            </p>
          </div>

          {/* Pill-Shaped Image Container (Full Color) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-3/4 rounded-[100px] border-4 border-yellow-400 overflow-hidden shadow-[15px_15px_0px_0px_rgba(250,204,21,0.3)]">
              <img 
                src="/own.jpg" 
                alt="Nitesh Jain" 
                className="w-full h-full object-cover transition-transform hover:scale-110 duration-700"
              />
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-yellow-400 border-4 border-black px-6 py-2 rounded-full whitespace-nowrap text-black">
                <p className="text-xs font-black uppercase">Nitesh Jain • Founder</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DARK BENTO SERVICES GRID */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-b-4 border-yellow-400">
        <div className="p-12 border-b-4 md:border-b-0 md:border-r-4 border-yellow-400 bg-[#151515] hover:bg-[#1A1A1A] transition-colors">
          <div className="w-12 h-12 bg-yellow-400 text-black rounded-full flex items-center justify-center font-black mb-6">01</div>
          <h3 className="text-3xl font-black mb-4 leading-none uppercase tracking-tighter text-white font-black">Elite <br/> Inventory</h3>
          <p className="font-bold text-sm text-gray-400 uppercase">Original components for Royal Enfield, Yamaha & more. 100% Genuine.</p>
        </div>
        <div className="p-12 border-b-4 md:border-b-0 md:border-r-4 border-yellow-400 bg-yellow-400 text-black">
          <div className="w-12 h-12 bg-black text-yellow-400 rounded-full flex items-center justify-center font-black mb-6 text-xl font-black italic">✓</div>
          <h3 className="text-3xl font-black mb-4 leading-none uppercase tracking-tighter">Master <br/> Tech Hub</h3>
          <p className="font-bold text-sm text-black uppercase leading-relaxed">
            Advanced diagnostic and repair facility located at Padawa, Khandwa.
          </p>
        </div>
        <div className="p-12 bg-[#151515] hover:bg-[#1A1A1A] transition-colors flex flex-col justify-between">
          <div>
            <div className="w-12 h-12 bg-white text-black border-4 border-yellow-400 rounded-full flex items-center justify-center font-black mb-6 text-xl font-black">!</div>
            <h3 className="text-3xl font-black mb-4 leading-none uppercase tracking-tighter text-white font-black italic">Direct <br/> Sourcing</h3>
          </div>
          <a href="https://wa.me/919826903030" className="text-sm font-black underline decoration-yellow-400 decoration-4 uppercase text-yellow-400">Whatsapp Depot ↗</a>
        </div>
      </section>

      {/* 4. BRAND LIST & LOCATION */}
      <footer className="bg-[#0A0A0A] p-12 md:p-20 text-center relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] mb-4 text-gray-500">Authorized Spares Depot</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-10 leading-none text-white font-black">
            149 Padawa, Vidhyuth Nagar, <br/> Khandwa, MP 450001
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
             {["Honda", "Hero", "Royal Enfield", "Bajaj", "Yamaha", "Suzuki"].map((brand) => (
               <div key={brand} className="border-4 border-yellow-400 px-6 py-2 text-sm font-black uppercase italic bg-black text-white shadow-[4px_4px_0px_0px_#FACC15]">
                 {brand}
               </div>
             ))}
          </div>
        </div>
        
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] select-none pointer-events-none">
          <span className="text-[25vw] font-black text-yellow-400">MOTO</span>
        </div>
      </footer>

    </div>
  );
}