import { NavLink } from "react-router-dom";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FooterLinksProps {
  mobile?: boolean;
}

const FooterLinks: React.FC<FooterLinksProps> = ({ mobile }) => {
  const [openCompany, setOpenCompany] = useState(false);
  const [openSupport, setOpenSupport] = useState(false);
  const [openUseful, setOpenUseful] = useState(false);

  const linkClass =
    "text-slate-300 hover:text-[#2ec4ff] transition-colors duration-300 text-[15px] block py-1";
  const headingClass =
    "text-[18px] font-semibold text-white mb-6 relative inline-block after:content-[''] after:absolute after:left-0 after:-bottom-[8px] after:w-[30px] after:h-[2px] after:bg-[#2ec4ff]";

  /* ================= MOBILE ACCORDION ================= */
  if (mobile) {
    return (
      <div className="flex flex-col gap-2 w-full">
        {/* Company */}
        <div className="border-b border-white/10">
          <button
            type="button"
            className="flex items-center justify-between w-full py-4 text-[16px] font-medium text-white"
            onClick={() => setOpenCompany((v) => !v)}
            aria-expanded={openCompany}
          >
            <span>Company</span>
            {openCompany ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              openCompany
                ? "max-h-[200px] opacity-100 pb-4"
                : "max-h-0 opacity-0",
            )}
          >
            <ul className="flex flex-col gap-2 pl-2">
              <li>
                <NavLink to="/" className={linkClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/about" className={linkClass}>
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/services" className={linkClass}>
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={linkClass}>
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink to="/company" className={linkClass}>
                  Company
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Support */}
        <div className="border-b border-white/10">
          <button
            type="button"
            className="flex items-center justify-between w-full py-4 text-[16px] font-medium text-white"
            onClick={() => setOpenSupport((v) => !v)}
            aria-expanded={openSupport}
          >
            <span>Support</span>
            {openSupport ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              openSupport
                ? "max-h-[200px] opacity-100 pb-4"
                : "max-h-0 opacity-0",
            )}
          >
            <ul className="flex flex-col gap-2 pl-2">
              <li>
                <NavLink to="/faq" className={linkClass}>
                  FAQ
                </NavLink>
              </li>
              <li>
                <NavLink to="/team-support" className={linkClass}>
                  Team Support
                </NavLink>
              </li>
              <li>
                <NavLink to="/privacypolicy" className={linkClass}>
                  Privacy Policy
                </NavLink>
              </li>
              <li>
                <NavLink to="/terms" className={linkClass}>
                  Terms & Conditions
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        {/* Useful Links */}
        <div className="border-b border-white/10">
          <button
            type="button"
            className="flex items-center justify-between w-full py-4 text-[16px] font-medium text-white"
            onClick={() => setOpenUseful((v) => !v)}
            aria-expanded={openUseful}
          >
            <span>Useful Links</span>
            {openUseful ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              openUseful
                ? "max-h-[200px] opacity-100 pb-4"
                : "max-h-0 opacity-0",
            )}
          >
            <ul className="flex flex-col gap-2 pl-2">
              <li>
                <NavLink to="/technical-support" className={linkClass}>
                  Technical Support
                </NavLink>
              </li>
              <li>
                <NavLink to="/customer-support" className={linkClass}>
                  Customer Support
                </NavLink>
              </li>
              <li>
                <NavLink to="/business-support" className={linkClass}>
                  Business Support
                </NavLink>
              </li>
              <li>
                <NavLink to="/company-overview" className={linkClass}>
                  Company Overview
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  /* ================= DESKTOP / TABLET ================= */
  return (
    <>
      {/* Company */}
      <div className="flex flex-col">
        <h4 className={headingClass}>Company</h4>
        <ul className="flex flex-col gap-2">
          <li>
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass}>
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink to="/services" className={linkClass}>
              Services
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/company" className={linkClass}>
              Company
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Support */}
      <div className="flex flex-col">
        <h4 className={headingClass}>Support</h4>
        <ul className="flex flex-col gap-2">
          <li>
            <NavLink to="/faq" className={linkClass}>
              FAQ
            </NavLink>
          </li>
          <li>
            <NavLink to="/team-support" className={linkClass}>
              Team Support
            </NavLink>
          </li>
          <li>
            <NavLink to="/privacypolicy" className={linkClass}>
              Privacy Policy
            </NavLink>
          </li>
          <li>
            <NavLink to="/terms" className={linkClass}>
              Terms & Conditions
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Useful Links */}
      <div className="flex flex-col">
        <h4 className={headingClass}>Useful Links</h4>
        <ul className="flex flex-col gap-2">
          <li>
            <NavLink to="/technical-support" className={linkClass}>
              Technical Support
            </NavLink>
          </li>
          <li>
            <NavLink to="/customer-support" className={linkClass}>
              Customer Support
            </NavLink>
          </li>
          <li>
            <NavLink to="/business-support" className={linkClass}>
              Business Support
            </NavLink>
          </li>
          <li>
            <NavLink to="/company-overview" className={linkClass}>
              Company Overview
            </NavLink>
          </li>
        </ul>
      </div>
    </>
  );
};

export default FooterLinks;
