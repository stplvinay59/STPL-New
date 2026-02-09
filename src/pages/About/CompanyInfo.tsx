import React, { useEffect, useRef, useState } from "react";

interface SectionContent {
  heading?: string;
  paragraphs: string[];
}

const companyContent: SectionContent = {
  paragraphs: [
    "Sudhana Telecommunications Private Limited (STPL) operates across all major IT buildings located in Hyderabad and is expanding gateway services to every IT/ITES building in Telangana. Our highly qualified team brings esteemed experience in ISP and Cloud services.",
    "We specialize in deploying multiple services including Data, Voice, Video, and IBS—offering both wired and wireless solutions like DSL, ADSL, Metro Ethernet, and GPON with triple play services, ILL, and Broadband. With strong onsite support and 24/7 certified network administrators, STPL ensures reliability and unique solutions for every customer.",
    "STPL is operating in all Major IT Buildings located in Hyderabad Region. We have a Highly Qualified Team with Esteem Experience in ISP and Cloud Services, and we are expanding our Gateway Services to each and every IT/ITES Building in Telangana Region. We deliver the mobility benefits of truly wired/wireless internet, whether inside or outside the office. The STPL team has strong dedicated Onsite Support with 24/7 Trained and Certified Network & System Administrators.",
  ],
};

const transformContent: SectionContent = {
  heading:
    "Transforming the Way IT Infrastructure Connects, Communicates, and Grows",
  paragraphs: [
    "At STPL, we are redefining connectivity for the digital age. With operations rooted in the heart of Hyderabad's major IT hubs, we are on a mission to revolutionize how businesses experience internet and communication technologies. Founded with a vision to bridge every IT/ITES building in Telangana with high-quality internet and telecom services, Sudhana Telecommunications Pvt Ltd brings together a team of highly qualified professionals with deep expertise in ISP, cloud, and infrastructure solutions.",
  ],
};

// Scroll fade-in hook
const useScrollFadeIn = (direction = "up", duration = 1, delay = 0) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return {
    ref,
    style: {
      transform: visible
        ? "translateY(0)"
        : direction === "up"
          ? "translateY(20px)"
          : "translateY(-20px)",
      opacity: visible ? 1 : 0,
      transition: `all ${duration}s ease ${delay}s`,
    },
  };
};

const CompanyInfo: React.FC = () => {
  const fadeInCompany = useScrollFadeIn("up", 1, 0.2);
  const fadeInTransform = useScrollFadeIn("up", 1, 0.4);

  return (
    <>
      <section
        {...fadeInCompany}
        className="bg-white dark:bg-background py-[40px] px-[5%] md:py-[60px] md:px-[10%] transition-colors duration-300"
      >
        <header className="mb-8">
          <h1 className="text-[1.6rem] md:text-[2.2rem] font-extrabold leading-[1.3] text-slate-900 dark:text-white">
            <span className="text-[#ff7f00]">Sudhana</span>{" "}
            <span className="text-[#0056b3] dark:text-[#2ec4ff]">
              Telecommunications
            </span>{" "}
            <span className="text-[#28a745]">Private</span>{" "}
            <span className="text-[#8b4513] dark:text-[#cd853f]">Limited</span>{" "}
            (STPL)
          </h1>
        </header>
        {companyContent.paragraphs.map((text, index) => (
          <p
            key={index}
            className="text-[1rem] leading-[1.7] text-slate-700 dark:text-slate-300 mb-5 text-justify"
          >
            {text}
          </p>
        ))}
      </section>

      <section
        {...fadeInTransform}
        className="bg-white dark:bg-background mt-[40px] md:mt-[80px] py-[40px] px-[5%] md:py-[80px] md:px-[10%] border-none outline-none transition-colors duration-300"
      >
        {transformContent.heading && (
          <h2 className="text-[1.4rem] md:text-[2rem] font-extrabold text-[#0a2540] dark:text-white mb-6">
            {transformContent.heading}
          </h2>
        )}
        {transformContent.paragraphs.map((text, index) => (
          <p
            key={index}
            className="text-[0.95rem] md:text-[1rem] leading-[1.8] text-[#444] dark:text-slate-400"
          >
            {text}
          </p>
        ))}
      </section>
    </>
  );
};

export default CompanyInfo;
