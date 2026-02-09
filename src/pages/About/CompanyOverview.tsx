import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const CompanyOverview = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative w-full py-20 md:py-[120px] px-5 bg-white dark:bg-background overflow-hidden transition-colors duration-300">
      {/* Top Connector Shadow Simulation */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[90%] h-[1px] bg-gradient-to-r from-transparent via-black/15 to-transparent dark:via-white/15"></div>

      <div
        ref={sectionRef}
        className={cn(
          "max-w-[960px] mx-auto text-center py-10 md:py-16 px-6 md:px-10 rounded-2xl transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16",
        )}
      >
        {/* Accent Line */}
        <div className="w-[80px] h-[4px] bg-gradient-to-r from-[#ff9f1c] to-[#ffbf69] rounded-full mx-auto mb-6"></div>

        <h1
          className={cn(
            "text-[2rem] md:text-[2.9rem] font-bold leading-[1.25] text-[#080808] dark:text-white mb-6 transition-all duration-900",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-7",
          )}
          style={{ transitionDelay: isVisible ? "0s" : "0s" }}
        >
          Reliable Connectivity May Seem Unattainable—But It Can Be Achieved
        </h1>

        <p
          className={cn(
            "text-[1rem] md:text-[1.15rem] leading-[1.75] text-black dark:text-slate-300 max-w-[780px] mx-auto transition-all duration-800",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5",
          )}
          style={{ transitionDelay: isVisible ? "0.25s" : "0s" }}
        >
          Businesses struggle with inconsistent speeds and downtime.
          <br />
          At STPL, we eliminate fragmented infrastructure with integrated
          connectivity solutions.
        </p>
      </div>
    </section>
  );
};

export default CompanyOverview;
