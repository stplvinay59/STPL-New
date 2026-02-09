import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ServicesSection = () => {
  return (
    <section className="relative px-5 py-20 text-center overflow-hidden max-sm:py-[70px] max-sm:px-[15px]">
      {/* Background Floating Lights */}
      <div className="absolute top-[-120px] left-[-120px] w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(0,102,255,0.15),transparent_70%)] animate-float-glow -z-0 pointer-events-none" />
      <div className="absolute bottom-[-150px] right-[-120px] w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(0,102,255,0.15),transparent_70%)] animate-float-glow [animation-delay:6s] -z-0 pointer-events-none" />

      <div className="relative z-10">
        <h2 className="text-[40px] font-bold text-black dark:text-white mb-3 relative animate-title-reveal max-md:text-[30px] max-sm:text-[26px]">
          Our Core Services
          <span className="absolute left-1/2 bottom-[-10px] w-0 h-1 bg-gradient-to-r from-[#0066ff] to-[#00c6ff] rounded-[4px] -translate-x-1/2 animate-underline-grow" />
        </h2>
        <p className="text-[16px] text-[#161617] dark:text-slate-300 max-w-[900px] mx-auto mb-[60px] leading-[1.7] animate-fade-up max-sm:text-[14px] max-sm:mb-[40px]">
          Internet, Cloud, Security & IT Services all delivered through a
          reliable, scalable, and future-ready digital infrastructure.
        </p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[35px] max-w-[1200px] mx-auto relative z-10">
        {[
          {
            title: "Managed IT Services",
            desc: "Optimize your IT infrastructure with professional managed services that reduce operational burden and improve performance.",
            tag: "IT Infrastructure",
            delay: "0.2s",
          },
          {
            title: "Internet Leased Line",
            desc: "Reliable, high-speed, dual-redundancy internet leased lines designed to boost business productivity.",
            tag: "High Availability",
            delay: "0.35s",
          },
          {
            title: "SIP Trunking Solutions",
            desc: "Advanced SIP trunking with call analytics, auto attendants, real-time monitoring, and call recording.",
            tag: "Voice Solutions",
            delay: "0.5s",
          },
          {
            title: "In-Building Solutions",
            desc: "Strong in-building networks for offices, hospitals, and commercial spaces ensuring seamless connectivity.",
            tag: "Enterprise Coverage",
            delay: "0.65s",
          },
        ].map((service, index) => (
          <Card
            key={index}
            className="group relative bg-[rgba(245,242,242,0.95)] dark:bg-card/95 rounded-[18px] p-[35px_28px] text-left shadow-[0_15px_35px_rgba(0,0,0,0.08)] dark:shadow-none overflow-hidden border-none dark:border dark:border-solid dark:border-white/200 animate-card-reveal transition-all duration-300 hover:-translate-y-[10px] hover:scale-[1.02] hover:shadow-[0_25px_55px_rgba(23,23,23,0.25)] dark:hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] max-md:p-[28px_22px]"
            style={{ animationDelay: service.delay }}
          >
            {/* Gradient Border Pseudo-element equivalent */}
            <div className="absolute inset-0 rounded-[18px] p-[2px] bg-[linear-gradient(120deg,transparent,#0066ff,#00c6ff,transparent)] [mask:linear-gradient(#fff_0_0)content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude] opacity-0 transition-opacity duration-400  pointer-events-none" />

            {/* Light Sweep Effect */}
            <div className="absolute top-[-50%] left-[-70%] w-[60%] h-[200%] bg-[linear-gradient(120deg,transparent,rgba(0,102,255,0.25),transparent)] rotate-[25deg] transition-[left] duration-700 pointer-events-none group-hover:left-[140%]" />

            <CardHeader className="p-0 mb-[14px]">
              <CardTitle className="text-[21px] font-semibold text-[#0b1c3f] dark:text-white transition-colors duration-300 group-hover:text-[#0066ff] dark:group-hover:text-[#00c6ff]">
                {service.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <p className="text-[14.5px] text-[#161617] dark:text-slate-300 leading-[1.7] mb-[18px]">
                {service.desc}
              </p>
              <span className="inline-block bg-gradient-to-r from-[#0066ff] to-[#00c6ff] text-white px-4 py-[6px] text-[12px] font-semibold rounded-[20px] tracking-[0.4px] shadow-[0_6px_15px_rgba(0,102,255,0.3)] transition-transform duration-300 group-hover:translate-x-[4px]">
                {service.tag}
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
