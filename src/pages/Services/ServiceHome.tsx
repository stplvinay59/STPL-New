import React from "react";

const ServiceHome: React.FC = () => {
  return (
    <main className="w-full overflow-x-hidden font-sans">
      {/* ==================== HERO SECTION ==================== */}
      <section
        className="relative min-h-[70vh] md:min-h-[80vh] lg:min-h-[90vh] flex flex-col items-center justify-center text-center px-[5%] py-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url("/assets/service-hero-bg.jpg")' }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/45 z-0"></div>

        {/* Content */}
        <div className="relative z-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-backwards">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold tracking-tight mb-5 leading-[1.2] text-white">
            Everything You Need, All in One Place
          </h2>

          <h4 className="text-[clamp(1rem,2.5vw,1.25rem)] max-w-[850px] leading-[1.6] text-slate-100 mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200 fill-mode-backwards">
            Your trusted partner for internet bandwidth, managed networks, and
            IT infrastructure services.
          </h4>
        </div>
      </section>
    </main>
  );
};

export default ServiceHome;
