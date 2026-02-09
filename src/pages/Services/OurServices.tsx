import React from "react";

const servicesData = [
  {
    icon: "fa-solid fa-wifi",
    title: "Internet Bandwidth",
    description:
      "High-speed, reliable internet connectivity for businesses of all sizes, with scalable plans and 24/7 support.",
  },
  {
    icon: "fa-solid fa-network-wired",
    title: "Managed Networks",
    description:
      "End-to-end network management, monitoring, and optimization to ensure seamless business operations.",
  },
  {
    icon: "fa-solid fa-server",
    title: "IT Infrastructure",
    description:
      "Comprehensive IT infrastructure solutions including servers, storage, and cloud integration tailored to your needs.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Security",
    description:
      "Ensuring physical security of server rooms and enforcing standardized protocols across the system environment.",
  },
];

const OurServices: React.FC = () => {
  return (
    <section className="py-20 px-5 bg-white dark:bg-background text-center transition-colors duration-300">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mb-4 text-slate-900 dark:text-white">
          Our IT & Networking Services
        </h2>

        <p className="text-[1.1rem] md:text-[1.2rem] text-slate-600 dark:text-slate-400 max-w-[900px] mx-auto mb-16 leading-relaxed">
          Explore our comprehensive suite of{" "}
          <span className="text-[#004e92] dark:text-[#2ec4ff] font-semibold">
            IT and networking solutions
          </span>{" "}
          designed to empower your business.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <div
              key={index}
              className="group relative bg-white dark:bg-card rounded-2xl p-10 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_16px_35px_rgba(0,0,0,0.15)] overflow-hidden border border-slate-100 dark:border-slate-800"
            >
              {/* Gradient Hover Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#004e92] to-[#ff6f00] opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="relative z-10">
                <div className="text-[50px] text-[#004e92] dark:text-[#2ec4ff] mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#ff6f00] dark:group-hover:text-[#ff8c42]">
                  <i className={service.icon}></i>
                </div>

                <h3 className="text-[1.6rem] font-semibold mb-4 text-slate-900 dark:text-white">
                  {service.title}
                </h3>

                <p className="text-[1rem] text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
