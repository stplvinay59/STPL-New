import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <div className="flex flex-col items-center justify-center py-[60px] px-[8%] text-center text-foreground bg-background max-md:py-[40px] max-md:px-[5%] max-sm:py-[30px] max-sm:px-[3%]">
      <h2 className="text-[2.5rem] font-bold text-primary text-center mb-8 tracking-[0.5px] leading-[1.3] max-md:text-[clamp(1.5rem,3.5vw,2rem)] max-sm:text-[clamp(1.2rem,3vw,1.6rem)]">
        Introducing Sudhana Telecommunications Private Limited
      </h2>
      <div className="flex justify-center items-center gap-10 mt-8 flex-wrap max-w-[900px] mx-auto">
        <div className="flex-none animate-[fade-in-scale_0.8s_ease-in-out]">
          <img
            src="networke.png"
            alt="Sudhana Telecommunications Team"
            height={400}
            width={400}
            className="max-w-full h-auto object-contain drop-shadow-[0_8px_16px_rgba(0,78,146,0.15)] dark:drop-shadow-[0_8px_16px_rgba(255,255,255,0.1)] transition-transform duration-300 hover:scale-105 max-md:h-[200px] max-md:w-[200px] max-sm:h-[150px] max-sm:w-[150px]"
          />
        </div>
        <div className="flex-1 min-w-[280px] animate-[fade-in-up_0.8s_ease-in-out_0.2s_both]">
          <p className="text-[1rem] leading-[1.8] text-muted-foreground mb-6 text-justify max-md:text-[0.95rem] max-sm:text-[0.9rem] max-sm:text-left">
            Join thousands of businesses that trust Sudhana Telecommunications
            for reliable and innovative solutions. The STPL Unified Platform
            delivers comprehensive IT infrastructure, managed services, and
            advanced security solutions for enterprises. Our certified engineers
            provide 24/7 support, ensuring seamless operations and
            high-performance services. We are committed to offering the most
            advanced and unique telecommunications solutions across Telangana,
            backed by a team of highly skilled and certified professionals.
          </p>
          <Button
            asChild
            className="bg-[#004e92] dark:bg-primary dark:text-primary-foreground text-white hover:bg-[#003366] dark:hover:bg-primary/90 hover:-translate-y-[3px] transition-all duration-300 font-semibold px-6 py-3 rounded-md max-md:w-[80%] max-md:max-w-[300px] max-sm:w-full max-sm:max-w-[250px]"
          >
            <a href="/Home">Get Started Today</a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CTASection;
