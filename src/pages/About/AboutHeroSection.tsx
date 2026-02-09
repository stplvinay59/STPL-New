import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const AboutHeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (heroRef.current) observer.observe(heroRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="w-full py-20 px-5 overflow-hidden bg-white dark:bg-background transition-colors duration-300">
      {/* Custom Float Animation Style */}
      <style>
        {`
          @keyframes floatImage {
            0% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
            100% { transform: translateY(0); }
          }
        `}
      </style>

      <div
        ref={heroRef}
        className={cn(
          "max-w-[1200px] mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16 transition-all duration-1000 ease-out",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16",
        )}
      >
        {/* Text Content */}
        <div className="flex-1 order-2 md:order-1 text-center md:text-left">
          <h1 className="text-[1.8rem] md:text-[2.6rem] leading-[1.3] mb-4 text-slate-900 dark:text-white font-bold">
            Sudhana's Messaging Solutions That Matter.
          </h1>
          <h4 className="text-[1.1rem] md:text-[1.3rem] font-medium text-slate-600 dark:text-slate-300 mb-6 italic">
            Driving Growth Through Seamless Connectivity.
          </h4>

          <p className="text-[1rem] leading-[1.7] mb-5 text-slate-700 dark:text-slate-300">
            Sudhana Telecommunications Pvt Ltd (STPL) is a leading provider of
            secure and efficient messaging solutions, specializing in SMS,
            Email, and Voice services.
          </p>

          <p className="text-[1rem] leading-[1.7] mb-5 text-slate-700 dark:text-slate-300">
            <strong>
              At STPL, we pride ourselves on our commitment to quality and
              customer satisfaction.
            </strong>
          </p>
        </div>

        {/* Image */}
        <div className="flex-1 order-1 md:order-2 flex justify-center w-full">
          <div className="w-full max-w-[460px]">
            <img
              src="/assets/images/About-img-02.png"
              alt="STPL illustration"
              className="w-full h-auto object-contain"
              style={{ animation: "floatImage 5s ease-in-out infinite" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSection;
