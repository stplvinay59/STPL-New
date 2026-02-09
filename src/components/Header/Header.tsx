import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home", end: true },
    { to: "/about", label: "About Us" },
    { to: "/services", label: "Services" },
    { to: "/contact", label: "Contact" },
    { to: "/company", label: "Company" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-gradient-to-tr dark:from-[#004e92] dark:to-[#03061c] text-slate-900 dark:text-white shadow-md transition-colors duration-300">
      <div className="container mx-auto flex items-center justify-between px-6 py-3 max-w-[1400px]">
        {/* LOGO */}
        <div className="flex items-center gap-4">
          <img
            src="/assets/images/logo.png"
            alt="Sudhana Telecommunications logo"
            className="h-[50px] rounded-md transition-transform duration-300 hover:scale-110 max-md:h-[40px] max-sm:h-[35px]"
          />
          <h1 className="flex-1 text-[1.2rem] font-bold tracking-widest uppercase bg-gradient-to-r from-[#003366] to-[#ff4500] dark:from-[#2ec4ff] dark:to-[#ff8c42] bg-clip-text text-transparent max-md:text-[1.1rem] max-sm:hidden">
            Sudhana Telecommunications Private Limited
          </h1>
        </div>

        {/* DESKTOP NAV & THEME TOGGLE */}
        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex items-center gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    "text-[1rem] p-2 transition-colors duration-300 hover:text-[#004e92] dark:hover:text-[#2ec4ff]",
                    isActive
                      ? "text-[#004e92] dark:text-[#2ec4ff]"
                      : "text-slate-700 dark:text-white",
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <ModeToggle />

          {/* MOBILE MENU (SHEET) */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-white dark:bg-gradient-to-l dark:from-[#03061c] dark:to-[#004e92] border-none text-slate-900 dark:text-white w-[260px] p-6"
              >
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      end={link.end}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        cn(
                          "block p-3 rounded-md text-center transition-all duration-300 hover:bg-slate-100 dark:hover:bg-white hover:text-[#004e92]",
                          isActive
                            ? "bg-slate-100 dark:bg-white text-[#004e92]"
                            : "text-slate-700 dark:text-white",
                        )
                      }
                    >
                      {link.label}
                    </NavLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
