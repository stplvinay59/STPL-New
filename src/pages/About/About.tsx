import AboutMain from "./AboutMain";
import AboutHeroSection from "./AboutHeroSection";
import CompanyOverview from "./CompanyOverview";
import CompanyInfo from "./CompanyInfo";
import RequestCallback from "./RequestCallback";

const About = () => {
  return (
    <div className="bg-white dark:bg-background transition-colors duration-300">
      <AboutMain />
      <AboutHeroSection />
      <CompanyOverview />
      <CompanyInfo />
      <RequestCallback />

      {/* ===== Video Section ===== */}
      <section className="w-[95%] md:w-[70%] mx-auto my-[30px] p-[10px] md:p-[20px] rounded-[20px] text-center">
        <video
          controls
          autoPlay
          muted
          playsInline
          className="w-[100%] md:w-[80%] max-w-full block mx-auto my-[20px] overflow-hidden rounded-[10px] md:rounded-[16px] border-[1.5px] border-black bg-black transition-transform duration-300 hover:scale-[1.01]"
        >
          <source src="/assets/videos/about-video-01.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </section>
    </div>
  );
};

export default About;
