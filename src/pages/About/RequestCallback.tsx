import React from "react";
import { Button } from "@/components/ui/button";

interface Card {
  title: string;
  description: string;
  buttonText: string;
  href: string;
  external?: boolean;
}

const cards: Card[] = [
  {
    title: "Request a Call Back",
    description: "We will be happy to address your queries.",
    buttonText: "Click Here",
    href: "/cust-support",
  },
  {
    title: "Connect on WhatsApp",
    description: "📱 1800 266 1111",
    buttonText: "WhatsApp",
    href: "https://wa.me/7337369743",
    external: true,
  },
  {
    title: "Support",
    description: "support@stpl.network",
    buttonText: "Email Us",
    href: "mailto:support@stpl.network",
  },
];

const RequestCallback: React.FC = () => {
  return (
    <section className="bg-white dark:bg-background py-[60px] px-[10%] font-sans transition-colors duration-300">
      <div className="text-center">
        <h2 className="text-[2rem] font-bold mb-10 text-[#0a2540] dark:text-white">
          Connect With Us
        </h2>

        <div className="flex flex-wrap justify-center gap-8 ">
          {cards.map((card, index) => (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 p-[30px_20px] rounded-xl shadow-[0_6px_20px_rgba(0,0,0,0.1)] w-[280px] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl border-t-4 border-[#0056b3] dark:border-[#2ec4ff] "
            >
              <h3 className="text-[1.3rem] mb-4 text-[#0056b3] dark:text-[#2ec4ff] font-semibold">
                {card.title}
              </h3>
              <p className="text-[1rem] mb-5 text-slate-700 dark:text-slate-300">
                {card.description}
              </p>
              <Button
                asChild
                className="bg-[#0056b3] hover:bg-[#003f7f] dark:bg-[#2ec4ff] dark:hover:bg-[#00b4ff] text-white font-semibold rounded-md px-5 py-2 transition-colors"
                variant="default"
              >
                <a
                  href={card.href}
                  {...(card.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {card.buttonText}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RequestCallback;
