import FooterLinks from "./FooterLinks";
import FooterContact from "./FooterContact";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
const Footer: React.FC = () => {
  return (
    <section className="bg-slate-950 text-white font-sans">
      <div className="w-full">
        <footer className="pt-[60px] pb-[20px]">
          {/* ===== DESKTOP / TABLET ===== */}
          <div className="container mx-auto px-6 max-w-[1400px] hidden md:grid md:grid-cols-[2fr_1fr_1fr_1fr_1.5fr] md:gap-8 lg:gap-10">
            {/* About */}
            <div className="flex flex-col gap-6">
              <img
                src="logo.png"
                alt="STPL Logo"
                className="w-[150px] h-auto object-contain rounded-lg"
              />

              <p className="text-[15px] leading-[1.6] text-slate-300 pr-4">
                Sudhana Telecommunications Pvt Ltd (STPL) is committed to
                delivering secure and efficient messaging solutions globally.
              </p>
            </div>

            <FooterLinks />
            <FooterContact />
          </div>

          {/* ===== MOBILE ACCORDION ===== */}
          <div className="md:hidden px-5 flex flex-col items-center w-full">
            <img
             src="logo.png"
              alt="STPL Logo"
              className="w-[150px] h-auto object-contain rounded-lg"
            />
            <FooterLinks mobile />
            <FooterContact mobile />
          </div>

          {/* Bottom Bar */}
          <div className="mt-[60px] md:border-b md:border-white/10 px-6 py-2 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="flex justify-center gap-4 md:order-3">
              <a
                href="#"
                className="w-[36px] h-[36px] rounded-full bg-white/5 flex items-center justify-center text-white transition-all duration-300 hover:bg-[#2ec4ff] hover:-translate-y-1"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-[36px] h-[36px] rounded-full bg-white/5 flex items-center justify-center text-white transition-all duration-300 hover:bg-[#2ec4ff] hover:-translate-y-1"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-[36px] h-[36px] rounded-full bg-white/5 flex items-center justify-center text-white transition-all duration-300 hover:bg-[#2ec4ff] hover:-translate-y-1"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="w-[36px] h-[36px] rounded-full bg-white/5 flex items-center justify-center text-white transition-all duration-300 hover:bg-[#2ec4ff] hover:-translate-y-1"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>

            <ul className="flex flex-wrap justify-center gap-6 list-none p-0 text-[14px] text-slate-400 md:order-2">
              <li>
                <a
                  href="/terms"
                  className="hover:text-[#2ec4ff] transition-colors"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  className="hover:text-[#2ec4ff] transition-colors"
                >
                  Privacy
                </a>
              </li>
              <li>
                <a
                  href="/trust"
                  className="hover:text-[#2ec4ff] transition-colors"
                >
                  Trust
                </a>
              </li>
              <li>
                <a
                  href="/cookies"
                  className="hover:text-[#2ec4ff] transition-colors"
                >
                  Cookie Preferences
                </a>
              </li>
              <li>
                <a
                  href="/donotsellmyinfo"
                  className="hover:text-[#2ec4ff] transition-colors"
                >
                  Do Not Sell My Info
                </a>
              </li>
            </ul>
          </div>

          <div className="flex justify-center text-center text-[14px] text-slate-500 md:justify-end py-2">
            <p>© 2025 Sudhana Telecommunications Pvt Ltd.</p>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default Footer;
