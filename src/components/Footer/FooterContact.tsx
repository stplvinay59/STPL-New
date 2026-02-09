import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp, MapPin, Phone, Mail } from "lucide-react";

interface FooterContactProps {
  mobile?: boolean;
}

const FooterContact: React.FC<FooterContactProps> = ({ mobile }) => {
  const [open, setOpen] = useState(false);

  /* ================= MOBILE ACCORDION ================= */
  if (mobile) {
    return (
      <div className="border-b border-white/10 w-full">
        <button
          type="button"
          className="flex items-center justify-between w-full py-4 text-[16px] font-medium text-white"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <span>Contact Us</span>
          {open ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>

        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-in-out",
            open ? "max-h-[300px] opacity-100 pb-4" : "max-h-0 opacity-0",
          )}
        >
          <div className="flex flex-col gap-3 pl-2 text-slate-300 text-[14px]">
            <p className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-[#2ec4ff]" />
              <a
                href="mailto:admin@stpl.network"
                className="hover:text-white transition-colors"
              >
                admin@stpl.network
              </a>
            </p>

            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#2ec4ff]" />
              <a
                href="tel:04045474747"
                className="hover:text-white transition-colors"
              >
                040-45474747
              </a>
            </p>

            <p className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-[#2ec4ff]" />
              <a
                href="tel:+919515999449"
                className="hover:text-white transition-colors"
              >
                +91 9515999449
              </a>
            </p>

            <p className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#2ec4ff] mt-1" />
              <a
                href="https://www.google.com/maps/place/SUDHANA+TELECOMMUNICATIONS+PVT+LTD/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                Hyderabad, Telangana, India.
              </a>
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ================= DESKTOP / TABLET ================= */
  return (
    <div className="flex flex-col">
      <h4 className="text-[18px] font-semibold text-white mb-6 relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-[8px] after:w-[30px] after:h-[2px] after:bg-[#2ec4ff]">
        Contact Us
      </h4>

      <div className="flex flex-col gap-4 text-slate-300 text-[15px]">
        <p className="flex items-center gap-3">
          <Mail className="h-4 w-4 text-[#2ec4ff]" />
          <a
            href="mailto:admin@stpl.network"
            className="hover:text-white transition-colors"
          >
            admin@stpl.network
          </a>
        </p>

        <p className="flex items-center gap-3">
          <Phone className="h-4 w-4 text-[#2ec4ff]" />
          <a
            href="tel:04045474747"
            className="hover:text-white transition-colors"
          >
            040-45474747
          </a>
        </p>

        <p className="flex items-center gap-3">
          <Phone className="h-4 w-4 text-[#2ec4ff]" />
          <a
            href="tel:+919515999449"
            className="hover:text-white transition-colors"
          >
            +91 9515999449
          </a>
        </p>

        <p className="flex items-start gap-3">
          <MapPin className="h-4 w-4 text-[#2ec4ff] mt-1" />
          <a
            href="https://www.google.com/maps/place/SUDHANA+TELECOMMUNICATIONS+PVT+LTD/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors"
          >
            Hyderabad, Telangana, India.
          </a>
        </p>
      </div>
    </div>
  );
};

export default FooterContact;
