import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const AboutMain = () => {
  const [isVisible, setIsVisible] = useState(false);
  const revealRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (revealRef.current) observer.observe(revealRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="relative w-full h-[70vh] md:h-[90vh] flex items-center bg-cover bg-right-center"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(6, 26, 44, 0.85) 20%, rgba(6, 26, 44, 0.1) 65%, rgba(6, 26, 44, 0.05) 90%), url('/assets/images/connection-city.jpg')`,
      }}
    >
      <div className="flex items-center gap-6 pl-[10%] pr-[5%] md:pl-[15%]">
        <div ref={revealRef} className="flex items-center gap-6">
          {/* Vertical Line */}
          <span
            className={cn(
              "w-[2px] bg-[#00b4ff] transition-all duration-1000 ease-out",
              isVisible ? "h-[70px]" : "h-0",
            )}
          ></span>

          {/* Text Content */}
          <div
            className={cn(
              "flex flex-col transition-all duration-1000 ease-out",
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10",
            )}
          >
            <h1
              className={cn(
                "text-white text-[1.5rem] md:text-[2.1rem] leading-tight font-normal whitespace-normal md:whitespace-nowrap transition-all duration-1000 delay-300",
                isVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-8",
              )}
            >
              | Our story: <span>How we</span>
              <br />|{" "}
              <span className="font-semibold text-white">
                uncomplicate and innovate
              </span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMain;
