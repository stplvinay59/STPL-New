import React from "react";

const ServicesIT: React.FC = () => {
  return (
    <section className="w-full overflow-x-hidden font-sans bg-white dark:bg-background transition-colors duration-300">
      {/* Custom Animation Styles */}
      <style>
        {`
                    @keyframes partnersScroll {
                        0% { transform: translateX(0); }
                        100% { transform: translateX(-50%); }
                    }
                    .animate-scroll {
                        animation: partnersScroll 30s linear infinite;
                    }
                    .animate-scroll:hover {
                        animation-play-state: paused;
                    }
                `}
      </style>

      {/* ================= OUR SERVICES ================= */}
      <section className="py-20 px-5 text-center bg-white dark:bg-background">
        <h2 className="text-[2rem] font-bold mb-10 bg-gradient-to-r from-[#003366] to-[#ff4500] dark:from-[#2ec4ff] dark:to-[#ff8c42] bg-clip-text text-transparent inline-block">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[1200px] mx-auto items-stretch">
          {[
            "Internet Leased Lines (ILL)",
            "Telephones (Landline)",
            "VoIP Services",
            "Cloud Collaboration",
            "In Building Solutions (IBS)",
            "DTH Service for Corporate Offices",
            "24/7 Support",
            "Maintain Infrastructure",
          ].map((service, idx) => (
            <div
              key={idx}
              className="h-full flex items-center justify-center text-center bg-[#f8faff] dark:bg-card p-6 rounded-xl text-lg font-medium text-slate-800 dark:text-slate-200 shadow-sm transition-all duration-300 hover:bg-[#004e92] dark:hover:bg-[#2ec4ff] hover:text-white dark:hover:text-white hover:-translate-y-1 hover:shadow-lg border border-slate-100 dark:border-slate-800 min-h-[100px]"
            >
              {service}
            </div>
          ))}
        </div>
      </section>

      {/* ================= BUILDINGS ================= */}
      <section className="py-20 px-5 text-center bg-gradient-to-b from-[#f9f9f9] to-white dark:from-slate-900/50 dark:to-background">
        <h2 className="text-[2.5rem] font-bold text-[#004e92] dark:text-white mb-6">
          Major IT Buildings Currently Handled By STPL
        </h2>

        <p className="max-w-[1000px] mx-auto mb-8 text-[1.1rem] leading-[1.8] text-slate-600 dark:text-slate-300 text-justify md:text-center">
          STPL is operating in all major IT buildings across the Hyderabad
          region. With a highly qualified team and extensive experience in ISP
          and cloud services, we continue to expand gateway services to every IT
          and ITES building in Telangana. Experience lightning-fast speeds,
          unmatched reliability, and enterprise-grade connectivity with our
          dedicated Internet Leased Lines.
        </p>

        <h4 className="text-[1.3rem] mb-8 text-slate-800 dark:text-slate-200">
          Below are the projects connected and maintained by{" "}
          <strong className="text-[#004e92] dark:text-[#2ec4ff]">
            Sudhana Telecommunications Pvt Ltd
          </strong>
        </h4>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-[1200px] mx-auto list-none p-0 items-stretch">
          {[
            "AUROBINDO ORBIT",
            "AUROBINDO REALITY GALAXY",
            "DSL ABACUS IT PARK",
            "GOWRA FOUNTAINHEAD",
            "GOWRA PALLADIUM",
            "GOWRA PLAZA",
            "PURAVANKARA - PURVA SUMMIT",
            "RAJAPUSHPA PARADIGM",
            "RAJAPUSHPA SUMMIT",
            "RMZ MY HOME - SKYVIEW - TOWER 10 (NON-SEZ)",
            "RMZ MY HOME - SKYVIEW TOWER 20 (SEZ)",
            "RMZ NEXITY",
            "THE SPIRE",
            "SALARPURIA SATTVA KNOWLEDGE CITY (PARCEL 4 AND ORWELL)",
            "SANDHYA ELITE",
            "SANDHYA TECHNO PARK & SBR SIRI",
            "SLN ONE WEST",
            "DALLAS CENTER",
            "CMR ONE VAJRAM",
            "MEENAKSHI TOWERS",
          ].map((building, idx) => (
            <li
              key={idx}
              className="h-full flex items-center justify-center text-center bg-white dark:bg-card p-4 rounded-lg text-base font-medium text-slate-800 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-800 transition-all duration-300 hover:bg-[#004e92] dark:hover:bg-[#2ec4ff] hover:text-white dark:hover:text-white hover:-translate-y-1 hover:shadow-md min-h-[80px]"
            >
              {building}
            </li>
          ))}
        </ul>
      </section>

      {/* ================= TELECOM PARTNERS ================= */}
      <section className="py-20 px-5 text-center bg-white dark:bg-background overflow-hidden">
        <h2 className="text-[2.5rem] font-bold text-[#004e92] dark:text-white mb-10">
          Our Telecom Partners
        </h2>

        <div className="relative w-full max-w-[1400px] mx-auto overflow-hidden group">
          <div className="flex animate-scroll whitespace-nowrap gap-8 w-max">
            {/* Duplicate the list to create seamless infinite scroll */}
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {[
                  { src: "Tata.png", alt: "Tata Communications" },
                  { src: "airtel.png", alt: "Airtel" },
                  { src: "ttsl.jpg", alt: "Tata Tele Business Services" },
                  { src: "bsnl.png", alt: "BSNL" },
                  { src: "jio.png", alt: "Jio" },
                  { src: "Sify--1.png", alt: "Sify" },
                  { src: "act.png", alt: "ACT" },
                  { src: "vi.png", alt: "Vodafone Idea" },
                ].map((logo, idx) => (
                  <div
                    key={`${i}-${idx}`}
                    className="bg-white dark:bg-white/90 min-w-[200px] h-[100px] p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md mx-4"
                  >
                    <img
                      src={`/assets/images/${logo.src}`}
                      alt={logo.alt}
                      className="max-w-[80%] max-h-[80%] object-contain"
                    />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INFRA PARTNERS ================= */}
      <section className="py-20 px-5 text-center bg-[#f9f9f9] dark:bg-slate-900/30 overflow-hidden">
        <h2 className="text-[2.5rem] font-bold text-[#004e92] dark:text-white mb-10">
          Our Infrastructure Partners
        </h2>

        <div className="relative w-full max-w-[1400px] mx-auto overflow-hidden group">
          <div className="flex animate-scroll whitespace-nowrap gap-8 w-max">
            {/* Duplicate the list to create seamless infinite scroll */}
            {[...Array(2)].map((_, i) => (
              <React.Fragment key={i}>
                {[
                  { src: "PURVA.png", alt: "Puravankara" },
                  { src: "gowra_ventures_logo.jpg", alt: "Gowra Ventures" },
                  { src: "rmz.png", alt: "RMZ Corp" },
                  { src: "auroreality.jpg", alt: "Aurobindo Realty" },
                  { src: "rajpushap.png", alt: "Rajapushpa Properties" },
                  { src: "terminus.png", alt: "Terminus" },
                  { src: "dsl.jpg", alt: "DSL" },
                  { src: "salarpuria-sattva.png", alt: "Salarpuria Sattva" },
                  { src: "preston-developers.jpeg", alt: "Preston Developers" },
                ].map((logo, idx) => (
                  <div
                    key={`${i}-${idx}`}
                    className="bg-white dark:bg-white/90 min-w-[200px] h-[100px] p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md mx-4"
                  >
                    <img
                      src={`/assets/images/${logo.src}`}
                      alt={logo.alt}
                      className="max-w-[90%] max-h-[90%] object-contain"
                    />
                  </div>
                ))}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default ServicesIT;
