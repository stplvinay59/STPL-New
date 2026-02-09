import React from "react";


const Company: React.FC = () => {
  return (
    <main className="font-sans text-slate-900 dark:text-slate-100 bg-white dark:bg-background transition-colors duration-300">
      {/* ================= HERO SECTION ================= */}
      <header
        className="relative min-h-[70vh] flex items-center justify-center text-center text-white bg-cover bg-center bg-fixed px-6"
        style={{ backgroundImage: 'url("/assets/images/company-bg.png")' }}
      >
        <div className="absolute inset-0 bg-black/25 z-[1]"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-b from-transparent to-white dark:to-background z-[1]"></div>

        <div className="relative z-[2] max-w-[1100px] animate-fade-in-up">
          <h1 className="font-serif text-[clamp(2.5rem,6vw,5rem)] font-extrabold mb-6 leading-tight tracking-tight">
            Empowering Connectivity
          </h1>
          <p className="text-[clamp(1.15rem,2.5vw,1.5rem)] leading-relaxed mb-10 opacity-95 max-w-[800px] mx-auto font-light">
            Enterprise-Grade Solutions for Seamless Communication
          </p>
          <a
            href="/contact"
            className="inline-block py-4 px-10 rounded-xl bg-[#ff8c42] text-white font-semibold text-lg transition-all duration-300 shadow-[0_8px_20px_rgba(255,69,0,0.3)] hover:bg-[#ff5c1a] hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(255,69,0,0.4)]"
            role="button"
            tabIndex={0}
          >
            Get Started Now
          </a>
        </div>
      </header>

      {/* ================= COMPANY OVERVIEW ================= */}
      <section className="py-24 px-6 md:px-12 max-w-[1400px] mx-auto">
        <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] font-bold text-[#0b1c2d] dark:text-white border-l-[5px] border-[#1f3a5f] dark:border-[#2ec4ff] pl-5 mb-10">
          Company Overview
        </h2>

        <div className="space-y-6 text-[clamp(1rem,1.8vw,1.1rem)] leading-relaxed text-slate-600 dark:text-slate-300">
          <p>
            Welcome to Sudhana Telecommunications Pvt Ltd (STPL). We deliver
            secure and efficient messaging and telecom solutions globally.
          </p>

          <p>
            STPL operates in all the major IT buildings within the Hyderabad
            region. With a highly qualified team of experts in ISP and Cloud
            Services, we are rapidly expanding our{" "}
            <strong className="text-[#2d7a5f] dark:text-[#4ade80]">
              Gateway Services
            </strong>{" "}
            to IT/ITES buildings across the Telangana region.
          </p>

          <p>
            Our expertise uniquely positions us in telecommunications, enabling
            us to deploy and manage multiple services including{" "}
            <strong className="text-[#2d7a5f] dark:text-[#4ade80]">
              Internet Leased Lines, SIP and IBS
            </strong>
            . We provide both wired and wireless internet solutions such as{" "}
            <strong className="text-[#2d7a5f] dark:text-[#4ade80]">
              Wireless networks and wired networks
            </strong>
            , along with triple-play services, internet leased lines, and
            broadband solutions.
          </p>

          <p>
            With STPL, customers experience the power of seamless and secure
            connectivity whether in the office or on the move. As a dedicated{" "}
            <strong className="text-[#2d7a5f] dark:text-[#4ade80]">
              Gateway Service Provider
            </strong>
            , we tailor telecom solutions to meet the unique requirements of
            every customer.
          </p>

          <p>
            Our services are backed by a strong, dedicated onsite support team,
            available{" "}
            <strong className="text-[#2d7a5f] dark:text-[#4ade80]">24/7</strong>
            , consisting of trained and certified Network & System
            Administrators ensuring uninterrupted operations.
          </p>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-background text-center bg-gradient-to-br from-[#eef2f6] to-white dark:from-[#0b1c2d] dark:to-background">
        <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] font-bold text-[#0b1c2d] dark:text-white mb-16">
          Why Choose STPL?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-[1300px] mx-auto">
          {[
            {
              icon: "network-card.png",
              title: "Reliable Connectivity",
              desc: "Our network backbone ensures minimal downtime and seamless internet experience.",
            },
            {
              icon: "technical-support.png",
              title: "24/7 Technical Support",
              desc: "Certified engineers are available around the clock for all support needs.",
            },
            {
              icon: "lock-2.png",
              title: "Secure Infrastructure",
              desc: "We implement end-to-end encryption and firewall systems for maximum security.",
            },
            {
              icon: "combo-chart--v1.png",
              title: "Scalable Solutions",
              desc: "Our services grow with your business — from startups to large enterprises.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-card p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:-translate-y-2 hover:shadow-lg transition-all duration-300 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1f3a5f] to-[#ff8c42] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#1f3a5f] to-[#0b1c2d] flex items-center justify-center shadow-md">
                <img
                  src={`https://img.icons8.com/ios-filled/50/ffffff/${item.icon}`}
                  alt={item.title}
                  className="w-10 h-10 brightness-0 invert"
                />
              </div>
              <h3 className="text-xl font-bold text-[#0b1c2d] dark:text-white mb-4">
                {item.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="py-24 px-6 md:px-12 bg-[#eef2f6] dark:bg-slate-900/50">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] font-bold text-[#0b1c2d] dark:text-white border-l-[5px] border-[#0b1c2d] dark:border-[#2ec4ff] pl-5 mb-8">
              Our Mission & Vision
            </h2>

            <div className="space-y-6 text-[clamp(1rem,1.8vw,1.1rem)] leading-relaxed text-slate-600 dark:text-slate-300">
              <p>
                At Sudhana Telecommunications Pvt Ltd (STPL), our mission is to
                empower businesses and communities with reliable and secure
                telecom infrastructure.
              </p>
              <p>
                Our vision is to become a leading force in telecommunications,
                recognized for our commitment to excellence, innovation, and
                service.
              </p>
              <p>
                As we grow, we remain rooted in our core values — integrity,
                innovation, and customer-centricity — ensuring that every
                connection we enable contributes to a smarter, more connected
                world.
              </p>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src="/assets/images/STPL-Innovation.png"
              alt="Vision and Mission"
              className="rounded-2xl shadow-xl hover:scale-[1.02] transition-transform duration-300 w-full max-w-[600px]"
            />
          </div>
        </div>
      </section>

      {/* ================= CORE VALUES ================= */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-background text-center">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] font-bold text-[#0b1c2d] dark:text-white mb-14">
            Our Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Integrity",
                desc: "We uphold the highest standards of integrity in all of our actions.",
              },
              {
                title: "Innovation",
                desc: "We continuously explore new technologies to deliver cutting-edge telecom solutions.",
              },
              {
                title: "Commitment",
                desc: "Our customers are our priority. We are committed to providing dependable service and 24/7 support.",
              },
            ].map((val, idx) => (
              <div
                key={idx}
                className="p-8 bg-[#eef2f6] dark:bg-card border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-white dark:hover:bg-slate-800 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
              >
                <h3 className="text-2xl font-bold text-[#ff8c42] mb-4">
                  {val.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LEADERSHIP ================= */}
      <section className="py-24 px-6 md:px-12 bg-[#eef2f6] dark:bg-slate-900/30">
        <div className="max-w-[1300px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] font-bold text-[#0b1c2d] dark:text-white mb-4">
              Our Leadership
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400">
              The Visionaries Behind STPL
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {[
              {
                name: "Dhanababu",
                role: "Founder & CEO",
                desc: "With over 15 years of experience in telecommunications, leads STPL's strategic vision.",
              },
              {
                name: "Sushant Tirumala",
                role: "Co-Founder & CTO",
                desc: "Technical visionary with expertise in network infrastructure and cloud solutions.",
              },
              {
                name: "Arun Kumar",
                role: "Head of Business Development",
                desc: "Leads strategic partnerships and expansion initiatives across new markets.",
              },
            ].map((leader, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-card rounded-2xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative pt-[100%] bg-slate-100 overflow-hidden">
                  <img
                    src="/assets/images/avatar.jpg"
                    alt={leader.role}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-bold text-[#0b1c2d] dark:text-white mb-2">
                    {leader.name}
                  </h3>
                  <span className="block text-[#ff8c42] font-semibold mb-4">
                    {leader.role}
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {leader.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPANY STATS ================= */}
      <section className="py-24 px-6 md:px-12 bg-white dark:bg-background">
        <h2 className="font-serif text-[clamp(2rem,4vw,2.8rem)] font-bold text-[#0b1c2d] dark:text-white text-center mb-6">
          Company Overview
        </h2>
        <p className="text-center text-slate-600 dark:text-slate-400 text-lg mb-16 max-w-[800px] mx-auto">
          Sudhana Telecommunications Pvt Ltd delivers cutting-edge telecom
          infrastructure solutions across Telangana.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 max-w-[1200px] mx-auto">
          {[
            { metric: "50+", label: "Enterprise Clients" },
            { metric: "15+", label: "Connected Buildings" },
            { metric: "24/7", label: "Network Operations" },
            { metric: "7+", label: "Years Experience" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-card p-10 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm text-center relative overflow-hidden group hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1f3a5f] to-[#ff8c42] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              <h3 className="font-serif text-[clamp(2.5rem,5vw,3.5rem)] font-extrabold text-[#ff8c42] mb-2 leading-none">
                {stat.metric}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 font-medium text-lg">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Company;
