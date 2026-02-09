

const CompanyOverView = () => {
  return (
    <main className="font-sans text-slate-800 dark:text-slate-100 bg-white dark:bg-background transition-colors duration-300">
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative py-[80px] md:py-[120px] text-center text-white bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(44, 62, 80, 0.8), rgba(44, 62, 80, 0.9)), url('/assets/images/Builidng-grayscale-BG-1.png')`,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5">
          <h1 className="text-[2.5rem] md:text-[3.5rem] font-bold mb-5 animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-backwards">
            Welcome to STPL
          </h1>
          <p className="text-[1.2rem] md:text-[1.5rem] mb-10 opacity-90 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200 fill-mode-backwards">
            Empowering Connections, Enabling Progress
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-10 mt-16">
            {[
              { num: "7+", label: "Years Experience" },
              { num: "1000+", label: "Happy Clients" },
              { num: "24/7", label: "Support" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="text-center animate-in fade-in slide-in-from-bottom-6 duration-1000 fill-mode-backwards"
                style={{ animationDelay: `${0.4 + idx * 0.1}s` }}
              >
                <span className="block text-[2.5rem] font-bold text-[#3498db]">
                  {stat.num}
                </span>
                <span className="text-[1.1rem] opacity-90">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= COMPANY DESCRIPTION ================= */}
      <section className="py-[60px] md:py-[80px] bg-[#f8f9fa] dark:bg-card/50">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-[#2c3e50] dark:text-white mb-4">
              About STPL
            </h2>
            <p className="text-[1.2rem] text-[#3498db]">
              Leading the Future of Telecommunications
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="w-full">
              <img
                src="/assets/images/building-connections.webp"
                alt="STPL Office Building"
                className="w-full rounded-lg shadow-md"
              />
            </div>

            <div className="p-8 bg-white dark:bg-card rounded-lg shadow-md">
              <p className="text-[1.1rem] font-semibold text-[#2c3e50] dark:text-white mb-5 leading-relaxed">
                Sudhana Telecommunications Private Limited (STPL) is a premier
                provider of comprehensive telecommunications solutions, serving
                businesses across India.
              </p>
              <p className="text-[#2c3e50] dark:text-slate-300 leading-[1.8] mb-5">
                Founded with a vision to revolutionize the telecommunications
                industry, STPL has grown into a trusted partner for businesses
                seeking reliable, innovative, and secure communication
                solutions. Our state-of-the-art infrastructure and dedicated
                team of experts ensure that we deliver excellence in every
                project we undertake.
              </p>

              <div className="mt-6 space-y-4">
                {[
                  "Industry-leading telecommunications solutions",
                  "24/7 technical support and maintenance",
                  "Nationwide network coverage",
                ].map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 text-[#2c3e50] dark:text-slate-300"
                  >
                    <i className="fas fa-check-circle text-[#3498db] text-xl"></i>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES OVERVIEW ================= */}
      <section className="py-[60px] md:py-[80px] bg-white dark:bg-background">
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-[#2c3e50] dark:text-white mb-4">
              Our Core Services
            </h2>
            <p className="text-[1.2rem] text-[#3498db]">
              Comprehensive Solutions for Modern Business
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "fa-network-wired",
                title: "Network Solutions",
                desc: "Enterprise-grade networking infrastructure with high reliability",
              },
              {
                icon: "fa-cloud",
                title: "Cloud Services",
                desc: "Scalable cloud solutions for growing businesses",
              },
              {
                icon: "fa-shield-alt",
                title: "Security Systems",
                desc: "Advanced security protocols and protection",
              },
              {
                icon: "fa-phone-alt",
                title: "VoIP Services",
                desc: "Modern voice communication solutions",
              },
            ].map((service, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-card p-8 rounded-lg shadow-md text-center hover:-translate-y-2 transition-transform duration-300 border border-slate-100 dark:border-slate-800"
              >
                <i
                  className={`fas ${service.icon} text-[2.5rem] text-[#3498db] mb-5 block`}
                ></i>
                <h3 className="text-[1.5rem] font-bold text-[#2c3e50] dark:text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VISION & MISSION ================= */}
      <section
        className="py-[60px] md:py-[80px] text-white bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(44, 62, 80, 0.9), rgba(44, 62, 80, 0.9)), url('/assets/images/Builidng-grayscale-BG-2.png')`,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-5">
          <div className="text-center mb-16">
            <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-white mb-4">
              Vision & Mission
            </h2>
            <p className="text-[1.2rem] text-slate-200 opacity-90">
              Building Tomorrow's Communication Infrastructure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vision */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg hover:-translate-y-2 transition-transform duration-300">
              <i className="fas fa-eye text-[2.5rem] text-[#3498db] mb-5 block"></i>
              <h3 className="text-[1.5rem] font-bold text-white mb-4">
                Our Vision
              </h3>
              <p className="text-slate-200 leading-relaxed">
                To be Hyderabad leading telecommunications provider, setting
                industry standards in innovation, reliability, and customer
                service.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg hover:-translate-y-2 transition-transform duration-300">
              <i className="fas fa-bullseye text-[2.5rem] text-[#3498db] mb-5 block"></i>
              <h3 className="text-[1.5rem] font-bold text-white mb-4">
                Our Mission
              </h3>
              <p className="text-slate-200 leading-relaxed">
                To deliver cutting-edge telecommunications solutions that
                empower businesses to thrive in the digital age.
              </p>
            </div>

            {/* Values */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg hover:-translate-y-2 transition-transform duration-300">
              <i className="fas fa-handshake text-[2.5rem] text-[#3498db] mb-5 block"></i>
              <h3 className="text-[1.5rem] font-bold text-white mb-4">
                Our Values
              </h3>
              <ul className="space-y-3 mt-4">
                {[
                  "Innovation Excellence",
                  "Customer Focus",
                  "Integrity & Trust",
                  "Quality Service",
                ].map((val, idx) => (
                  <li key={idx} className="pl-5 relative text-slate-200">
                    <span className="absolute left-0 text-[#3498db]">•</span>
                    {val}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LEADERSHIP ================= */}
      <section className="py-[60px] md:py-[100px] bg-gradient-to-b from-[#f8f9fa] to-white dark:from-background dark:to-background relative overflow-hidden">
        {/* Background Radial Effect */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(52,152,219,0.05)_0%,transparent_70%)] pointer-events-none"></div>

        <div className="max-w-[1200px] mx-auto px-5 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-[#2c3e50] dark:text-white mb-4">
              Our Leadership
            </h2>
            <p className="text-[1.2rem] text-[#3498db]">
              The Visionaries Behind STPL
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {[
              {
                name: "Sudhanshu Vardhan",
                role: "Founder & CEO",
                desc: "With over 15 years of experience in telecommunications, leads STPL's strategic vision and growth initiatives.",
                tags: ["Strategic Planning", "Innovation", "Leadership"],
              },
              {
                name: "Raj Kumar",
                role: "Co-Founder & CTO",
                desc: "Technical visionary with expertise in network infrastructure and cloud solutions, driving STPL's technological advancement.",
                tags: ["Network Architecture", "Cloud Computing", "Innovation"],
              },
              {
                name: "Arun Patel",
                role: "Head of Business Development",
                desc: "Leads strategic partnerships and expansion initiatives across new markets and sectors.",
                tags: [
                  "Business Strategy",
                  "Market Analysis",
                  "Partnership Building",
                ],
              },
            ].map((leader, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-card rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_40px_rgba(0,0,0,0.15)] hover:-translate-y-2 transition-all duration-300 group opacity-0 animate-in fade-in slide-in-from-bottom-8 fill-mode-forwards"
                style={{ animationDelay: `${0.2 * (idx + 1)}s` }}
              >
                <div className="relative pt-[100%] bg-gradient-to-tr from-[#2c3e50] to-[#3498db] overflow-hidden">
                  <img
                    src="/assets/images/avatar.jpg"
                    alt={leader.role}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />

                  {/* Social Links Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex justify-center gap-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <a
                      href="#"
                      className="text-white hover:text-[#3498db] text-xl transition-colors"
                    >
                      <i className="fab fa-linkedin"></i>
                    </a>
                    <a
                      href="#"
                      className="text-white hover:text-[#3498db] text-xl transition-colors"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                  </div>
                </div>

                <div className="p-6 text-center">
                  <h3 className="text-[1.4rem] font-bold text-[#2c3e50] dark:text-white mb-1">
                    {leader.name}
                  </h3>
                  <span className="block text-[#3498db] font-medium mb-4">
                    {leader.role}
                  </span>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-5">
                    {leader.desc}
                  </p>

                  <div className="flex flex-wrap justify-center gap-2">
                    {leader.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="bg-[#3498db]/10 text-[#3498db] px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CompanyOverView;
