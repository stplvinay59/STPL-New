import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Network,
  ShieldCheck,
  Cloud,
  Headset,
  Activity,
  Users,
  Wrench,
  Phone,
  Mail,
  Calendar,
} from "lucide-react";

const BusinessSupport = () => {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Business Support Hero Section */}
      <section className="relative py-32 px-5 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/images/building-connections.webp')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#03061c]/90 to-[#004e92]/90" />
        </div>
        <div className="relative z-10 max-w-[1000px] mx-auto animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-wide">
            Enterprise Business Support
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-10 max-w-3xl mx-auto">
            Comprehensive solutions for your telecommunications infrastructure
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in duration-1000 delay-200">
            <Button
              asChild
              className="rounded-full px-8 py-6 text-lg font-bold bg-[#004e92] hover:bg-[#003b70] text-white hover:scale-105 transition-all shadow-lg hover:shadow-xl"
            >
              <a href="contact.html#getintouch">Schedule Consultation</a>
            </Button>
            <Button
              asChild
              variant="outline"
              className="rounded-full px-8 py-6 text-lg font-bold bg-transparent text-white border-white hover:bg-white hover:text-[#004e92] hover:scale-105 transition-all shadow-lg hover:shadow-xl"
            >
              <a href="#solutions">Explore Solutions</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Business Solutions */}
      <section
        className="py-20 px-5 bg-slate-50 dark:bg-card/50"
        id="solutions"
      >
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] dark:text-blue-400 mb-4">
              Enterprise Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tailored telecommunications solutions for your business needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Network,
                title: "Network Infrastructure",
                desc: "Enterprise-grade networking solutions with high availability and redundancy",
                features: [
                  "High-speed Fiber Connectivity",
                  "Network Architecture Design",
                  "24/7 Infrastructure Support",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Security Services",
                desc: "Comprehensive security solutions for enterprise networks",
                features: [
                  "Advanced Firewall Protection",
                  "Threat Detection & Response",
                  "Compliance Management",
                ],
              },
              {
                icon: Cloud,
                title: "Cloud Integration",
                desc: "Seamless cloud connectivity and hybrid solutions",
                features: [
                  "Cloud Network Design",
                  "Hybrid Cloud Solutions",
                  "Cloud Security Services",
                ],
              },
            ].map((solution, index) => (
              <Card
                key={index}
                className="hover:-translate-y-2 hover:shadow-xl transition-all duration-300 dark:bg-card border-none shadow-md"
              >
                <CardContent className="p-8">
                  <solution.icon className="w-12 h-12 text-[#004e92] dark:text-blue-400 mb-6" />
                  <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {solution.desc}
                  </p>
                  <ul className="space-y-3">
                    {solution.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm font-medium"
                      >
                        <span className="text-[#004e92] dark:text-blue-400 text-lg leading-none">
                          •
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Support Services */}
      <section className="py-20 px-5 bg-white dark:bg-background">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] dark:text-blue-400 mb-4">
              Enterprise Support Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Dedicated support for your business operations
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Headset,
                title: "24/7 Technical Support",
                desc: "Round-the-clock assistance from our expert engineering team",
              },
              {
                icon: Activity,
                title: "Performance Monitoring",
                desc: "Proactive monitoring and performance optimization",
              },
              {
                icon: Users,
                title: "Dedicated Account Team",
                desc: "Personalized support and account management",
              },
              {
                icon: Wrench,
                title: "Maintenance Services",
                desc: "Regular maintenance and system updates",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors duration-300"
              >
                <item.icon className="w-12 h-12 text-[#004e92] dark:text-blue-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Level Agreements */}
      <section className="py-20 px-5 bg-slate-50 dark:bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] dark:text-blue-400 mb-4">
              Service Level Agreements
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to enterprise service excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                title: "Response Time",
                value: "< 15 min",
                desc: "Critical issue response time",
              },
              {
                title: "Network Uptime",
                value: "99.99%",
                desc: "Guaranteed network availability",
              },
              {
                title: "Resolution Time",
                value: "4 hours",
                desc: "Average issue resolution time",
              },
            ].map((sla, index) => (
              <Card
                key={index}
                className="dark:bg-card border-none shadow-md hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold mb-4 text-foreground/80">
                    {sla.title}
                  </h3>
                  <div className="text-4xl md:text-5xl font-bold text-[#004e92] dark:text-blue-400 my-6">
                    {sla.value}
                  </div>
                  <p className="text-muted-foreground">{sla.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-5 bg-white dark:bg-background" id="consult">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#004e92] dark:text-blue-400 mb-4">
              Enterprise Support Contacts
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get in touch with our business support team
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-all dark:bg-card">
              <CardContent className="p-8">
                <Phone className="w-10 h-10 text-[#004e92] dark:text-blue-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-6">
                  Enterprise Support Line
                </h3>
                <div className="space-y-2">
                  <p>
                    <a
                      href="tel:04045474747"
                      className="text-lg font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      040-45474747
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:+917337369743"
                      className="text-lg font-bold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      +91 7337369743
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all dark:bg-card">
              <CardContent className="p-8">
                <Mail className="w-10 h-10 text-[#004e92] dark:text-blue-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-6">Business Email</h3>
                <a
                  href="mailto:enterprise@stpl.network"
                  className="text-lg font-bold text-blue-600 dark:text-blue-400 hover:underline block mt-4"
                >
                  enterprise@stpl.network
                </a>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-all dark:bg-card">
              <CardContent className="p-8">
                <Calendar className="w-10 h-10 text-[#004e92] dark:text-blue-400 mx-auto mb-6" />
                <h3 className="text-xl font-bold mb-6">Schedule Meeting</h3>
                <Button
                  onClick={() =>
                    (window.location.href = "contact.html#contact")
                  }
                  className="bg-[#004e92] hover:bg-[#003b70] rounded-full px-8 py-2 font-bold mt-2"
                >
                  Book Appointment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
};

export default BusinessSupport;
