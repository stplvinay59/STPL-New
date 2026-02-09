import React from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Headset,
  Ticket,
  Book,
  PhoneCall,
  FileText,
  Video,
  Wrench,
  Download,
  Mail,
  MessageCircle,
} from "lucide-react";

const TechnicalSupport: React.FC = () => {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Hero Section */}
      <section
        id="hero"
        className="relative flex items-center justify-center text-center px-5 py-[120px] pb-[80px] bg-cover bg-center min-h-[60vh] text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('/assets/images/Trust-section-banner.jpg')`,
        }}
        aria-labelledby="tech-support-title"
      >
        <div className="z-10 max-w-[800px]">
          <h1
            id="tech-support-title"
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Technical Support Center
          </h1>
          <p className="text-lg md:text-2xl opacity-90">
            Get expert help and resources for all your telecommunications needs
          </p>
        </div>
      </section>

      {/* Quick Support */}
      <section
        id="quick-support"
        className="py-20 px-5 bg-slate-50 dark:bg-background"
      >
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#004e92] dark:text-blue-400">
            Quick Support Actions
          </h2>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Headset className="w-12 h-12 text-primary mb-4" />,
                title: "24/7 Support",
                text: "Contact our technical team anytime",
                link: "#contact",
                linkText: "Get Help",
              },
              {
                icon: <Ticket className="w-12 h-12 text-primary mb-4" />,
                title: "Submit Ticket",
                text: "Create a support ticket for detailed assistance",
                link: "#ticket",
                linkText: "Raise Ticket",
              },
              {
                icon: <Book className="w-12 h-12 text-primary mb-4" />,
                title: "Knowledge Base",
                text: "Access our technical documentation",
                link: "#kb",
                linkText: "Learn More",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 dark:bg-card"
              >
                <div className="flex justify-center">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-6">{item.text}</p>
                <Button
                  asChild
                  className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold px-8"
                >
                  <a href={item.link}>{item.linkText}</a>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Common Issues */}
      <section id="solutions" className="py-20 px-5 bg-white dark:bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#004e92] dark:text-blue-400">
            Support & Solutions
          </h2>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Network Connectivity",
                items: [
                  "Internet Connection Issues",
                  "Network Configuration",
                  "Speed Optimization",
                  "Router Setup",
                ],
              },
              {
                title: "VoIP Services",
                items: [
                  "Voice Quality Issues",
                  "Call Setup Problems",
                  "SIP Configuration",
                  "Echo Troubleshooting",
                ],
              },
              {
                title: "Security Solutions",
                items: [
                  "Firewall Configuration",
                  "VPN Setup",
                  "Security Patches",
                  "Threat Prevention",
                ],
              },
              {
                title: "Data Services",
                items: [
                  "Data Backup Solutions",
                  "Cloud Integration",
                  "Storage Management",
                  "Data Recovery",
                ],
              },
            ].map((section, idx) => (
              <div
                key={idx}
                className="bg-slate-50 dark:bg-card p-8 rounded-lg border-l-4 border-l-blue-500 shadow-sm"
              >
                <h3 className="text-xl font-bold mb-5 text-foreground">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-muted-foreground"
                    >
                      <span className="text-blue-500 font-bold">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Resources */}
      <section
        id="resources"
        className="py-20 px-5 bg-slate-50 dark:bg-background"
      >
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#004e92] dark:text-blue-400">
            Technical Resources
          </h2>

          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <FileText className="w-12 h-12 text-blue-500 mb-4" />,
                title: "Product Manuals",
                desc: "Detailed documentation for all our products",
                linkText: "View Manuals",
                link: "#manuals",
              },
              {
                icon: <Video className="w-12 h-12 text-blue-500 mb-4" />,
                title: "Video Tutorials",
                desc: "Step-by-step guides and tutorials",
                linkText: "Watch Now",
                link: "#tutorials",
              },
              {
                icon: <Wrench className="w-12 h-12 text-blue-500 mb-4" />,
                title: "Troubleshooting Tools",
                desc: "Diagnostic and repair tools",
                linkText: "Access Tools",
                link: "#tools",
              },
              {
                icon: <Download className="w-12 h-12 text-blue-500 mb-4" />,
                title: "Downloads",
                desc: "Software updates and utilities",
                linkText: "Download Now",
                link: "#downloads",
              },
            ].map((resource, idx) => (
              <Card
                key={idx}
                className="text-center p-6 hover:shadow-lg transition-shadow dark:bg-card"
              >
                <div className="flex justify-center">{resource.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-foreground">
                  {resource.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  {resource.desc}
                </p>
                <a
                  href={resource.link}
                  className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                >
                  {resource.linkText}
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section
        id="contact"
        className="py-20 px-5 bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-slate-900 dark:to-blue-900 text-white"
      >
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Need Additional Help?
          </h2>

          <div className="grid gap-8 grid-cols-1 md:grid-cols-3">
            {[
              {
                icon: <PhoneCall className="w-8 h-8" />,
                title: "Call Support",
                content: (
                  <>
                    <p>
                      <a href="tel:04045474747" className="hover:underline">
                        040-45474747
                      </a>
                    </p>
                    <p>
                      <a href="tel:+919515999449" className="hover:underline">
                        +91 9515999449
                      </a>
                    </p>
                  </>
                ),
              },
              {
                icon: <Mail className="w-8 h-8" />,
                title: "Email Support",
                content: (
                  <>
                    <p>
                      <a
                        href="mailto:support@stpl.network"
                        className="hover:underline"
                      >
                        support@stpl.network
                      </a>
                    </p>
                    <p>
                      <a
                        href="mailto:tech@stpl.network"
                        className="hover:underline"
                      >
                        tech@stpl.network
                      </a>
                    </p>
                  </>
                ),
              },
              {
                icon: <MessageCircle className="w-8 h-8" />,
                title: "Live Chat",
                content: (
                  <div className="mt-2">
                    <p className="mb-4">Available 24/7</p>
                    <Button
                      variant="secondary"
                      className="rounded-full px-6 font-semibold bg-white text-blue-600 hover:bg-slate-100"
                    >
                      Start Chat
                    </Button>
                  </div>
                ),
              },
            ].map((option, idx) => (
              <div
                key={idx}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center border border-white/20"
              >
                <div className="flex justify-center mb-4">{option.icon}</div>
                <h3 className="text-xl font-bold mb-4">{option.title}</h3>
                <div className="space-y-2">{option.content}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default TechnicalSupport;
