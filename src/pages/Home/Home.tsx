// import Digital from "./Digital";
// import "./Home.css"; // Removed CSS import
import { useEffect, useRef } from "react";
import ServicesSection from "./ServicesSection";
import CTASection from "./CTASection";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface MainCardItem {
  id: number;
  image: string;
  tag: string;
  description: string;
  type: "internet" | "managed" | "infrastructure" | "security";
}

const cards: MainCardItem[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
    tag: "INTERNET",
    description:
      "High-speed, reliable internet connectivity with scalable plans and 24/7 support.",
    type: "internet",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1683322499436-f4383dd59f5a?q=80&w=1171",
    tag: "MANAGED NETWORKS",
    description: "End-to-end network monitoring, management, and optimization.",
    type: "managed",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1762163516269-3c143e04175c?q=80&w=1176",
    tag: "IT INFRASTRUCTURE",
    description:
      "Servers, storage, and cloud solutions tailored to your business.",
    type: "infrastructure",
  },
  {
    id: 4,
    image:
      "https://securitybrief.com.au/uploads/story/2022/08/05/GettyImages-1296650655.webp",
    tag: "SECURITY",
    description: "Enterprise-grade physical and digital security solutions.",
    type: "security",
  },
];

const Home = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  /* Pause animation on hover */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    track.addEventListener("mouseenter", () => {
      track.style.animationPlayState = "paused";
    });

    track.addEventListener("mouseleave", () => {
      track.style.animationPlayState = "running";
    });

    return () => {
      if (track) {
        track.removeEventListener("mouseenter", () => {});
        track.removeEventListener("mouseleave", () => {});
      }
    };
  }, []);

  const getTagColor = (type: MainCardItem["type"]) => {
    switch (type) {
      case "internet":
        return "text-[#00c2ff]";
      case "managed":
        return "text-[#00ff9c]";
      case "infrastructure":
        return "text-[#ffb703]";
      case "security":
        return "text-[#ff4d6d]";
      default:
        return "text-muted-foreground";
    }
  };

  return (
    <div className="bg-background min-h-screen">
      {/* HERO SECTION */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden bg-background dark:bg-[#050505] text-foreground px-[8%] max-md:min-h-[70vh] max-md:px-[5%]">
        {/* Animated Background Wrapper */}
        <div
          className="absolute inset-0 z-0 animate-[hero-3d_18s_ease-in-out_infinite_alternate] transform-style-3d origin-center pointer-events-none"
          style={{
            backgroundImage: 'url("/assets/images/Main-Background.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <video
            autoPlay
            muted
            loop
            className="absolute inset-0 h-full w-full object-cover max-w-full opacity-40 dark:opacity-30"
          >
            <source src="/assets/video/hero-video.mp4" type="video/mp4" />
          </video>
          {/* Hero Overlay to ensure text readability in light mode */}
          <div className="absolute inset-0 bg-white/50 dark:bg-black/50 z-[1]" />
        </div>

        <div className="relative z-10 max-w-[700px]">
          <h1 className="text-[2.5rem] font-bold leading-[1.2] text-slate-900 dark:text-white max-md:text-[2rem]">
            Welcome to{" "}
            <span className="text-[#004e92] dark:text-[#2ec4ff]">
              Sudhana Telecommunications
            </span>
          </h1>
          <p className="mt-4 text-[1.05rem] font-medium text-slate-700 dark:text-white/85 max-md:text-[0.95rem]">
            Experience the future of communication with your regional messaging
            solutions provider.
          </p>
        </div>
      </section>

      <CTASection />

      {/* CARD SCROLLER */}
      <section className="overflow-hidden py-16 text-foreground bg-secondary/10 dark:bg-black">
        <div
          className="flex w-full flex-wrap justify-center gap-8"
          ref={trackRef}
        >
          {cards.map((card, index) => (
            <Card
              key={`${card.id}-${index}`}
              className="w-[320px] overflow-hidden rounded-2xl border border-border dark:border-white/5 bg-card dark:bg-[#0b0b0b] text-card-foreground dark:text-white transition-all duration-400 hover:-translate-y-2 hover:shadow-lg dark:hover:shadow-[0_20px_40px_rgba(0,170,255,0.15)] max-md:w-[260px]"
            >
              <div className="h-[180px] w-full">
                <img
                  src={card.image}
                  alt={card.tag}
                  className="h-full w-full object-cover"
                />
              </div>

              <CardContent className="p-[1.4rem]">
                <span
                  className={cn(
                    "text-[0.65rem] font-semibold tracking-[1px] uppercase",
                    getTagColor(card.type),
                  )}
                >
                  {card.tag}
                </span>
                <p className="my-[0.8rem] mb-4 text-[0.9rem] text-muted-foreground dark:text-white/85">
                  {card.description}
                </p>
                <a
                  href="#"
                  className="text-[0.9rem] text-[#004e92] dark:text-[#2ec4ff] no-underline hover:underline"
                >
                  Explore More →
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* < Digital /> */}

      <ServicesSection />
    </div>
  );
};

export default Home;
