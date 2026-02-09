import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const FAQ = () => {
  const faqData = [
    {
      question: "What makes STPL different?",
      answer: "STPL provides secure, fast messaging and customized support.",
    },
    {
      question: "How secure are my conversations?",
      answer: "We offer end-to-end encryption and strict privacy protocols.",
    },
    {
      question: "Can I personalize my experience?",
      answer: "Customize features and interface to suit your needs.",
    },
    {
      question: "What group features are available?",
      answer: "Advanced group management and broadcast tools.",
    },
  ];

  const [openItem, setOpenItem] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <section
      className="py-20 px-5 bg-background text-foreground transition-colors duration-300"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-[800px] mx-auto">
        <div className="text-center mb-12">
          <h2
            id="faq-heading"
            className="text-3xl md:text-4xl font-bold mb-4 text-[#004e92] dark:text-blue-400"
          >
            Frequently Asked Questions
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-[#004e92] to-[#00a8e8] mx-auto rounded-full"></div>
        </div>

        <div className="w-full space-y-4">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="border rounded-lg px-4 bg-white dark:bg-card shadow-sm hover:shadow-md transition-all duration-200"
            >
              <button
                onClick={() => toggleItem(index)}
                className="flex flex-1 items-center justify-between w-full py-4 font-semibold transition-all hover:text-[#004e92] dark:hover:text-blue-400 [&[data-state=open]>svg]:rotate-180"
                data-state={openItem === index ? "open" : "closed"}
              >
                <span className="text-left text-lg">{item.question}</span>
                <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200" />
              </button>
              <div
                className={cn(
                  "overflow-hidden text-base transition-all duration-300 ease-in-out",
                  openItem === index
                    ? "max-h-40 opacity-100 pb-4"
                    : "max-h-0 opacity-0",
                )}
              >
                <div className="text-muted-foreground">{item.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
