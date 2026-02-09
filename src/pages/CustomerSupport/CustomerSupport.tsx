import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Headset,
  CheckCircle,
  Phone,
  MessageCircle,
  Mail,
  Ticket,
  Zap,
  Wrench,
  Users,
  Clock,
  User,
} from "lucide-react";

const CustomerSupport = () => {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Customer Support Hero Section */}
      <section className="relative py-32 px-5 text-center text-white overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('/assets/images/building-connections.webp')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#004e92]/90 to-[#03061c]/90" />
        </div>
        <div className="relative z-10 max-w-[800px] mx-auto animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            24/7 Customer Support
          </h1>
          <p className="text-xl opacity-90 mb-8">
            Expert engineers available round the clock for your assistance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in duration-1000 delay-200">
            <Button
              asChild
              className="rounded-full px-8 py-6 text-lg font-bold bg-[#004e92] hover:bg-[#003b70] text-white hover:scale-105 transition-all shadow-lg hover:shadow-xl"
            >
              <a href="tel:+917337369743">Call Now</a>
            </Button>
            <Button
              asChild
              variant="secondary"
              className="rounded-full px-8 py-6 text-lg font-bold hover:scale-105 transition-all shadow-lg hover:shadow-xl text-[#004e92]"
            >
              <a href="https://wa.me/7337369743">Live Chat</a>
            </Button>
          </div>
        </div>
      </section>

      {/* 24/7 Support Highlight */}
      <section className="py-20 px-5 bg-slate-50 dark:bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <div className="bg-white dark:bg-card p-10 rounded-3xl shadow-xl text-center">
            <div className="inline-flex justify-center items-center p-4 rounded-full bg-blue-50 dark:bg-blue-900/20 mb-6 animate-pulse">
              <Headset className="w-12 h-12 text-[#004e92] dark:text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold mb-4 text-[#004e92] dark:text-blue-400">
              24/7 Engineer Assistance
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-[800px] mx-auto">
              Our team of expert engineers is available 24 hours a day, 7 days a
              week to provide immediate assistance for all your
              telecommunications needs.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left max-w-4xl mx-auto">
              {[
                "Instant Technical Support",
                "Remote Troubleshooting",
                "Emergency Response",
                "On-Site Support Available",
              ].map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 text-lg font-medium"
                >
                  <CheckCircle className="w-6 h-6 text-green-500 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-20 px-5 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#004e92] dark:text-blue-400 mb-12">
            Multiple Support Channels
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Phone,
                title: "Phone Support",
                desc: "Direct line to our engineers",
                content: (
                  <>
                    <a
                      href="tel:+914045474747"
                      className="block p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-[#004e92] dark:text-blue-400 font-semibold mb-1"
                    >
                      040-45474747
                    </a>
                    <a
                      href="tel:+917337369746"
                      className="block p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-[#004e92] dark:text-blue-400 font-semibold"
                    >
                      +91 7337369746
                    </a>
                  </>
                ),
              },
              {
                icon: MessageCircle,
                title: "Live Chat",
                desc: "Instant messaging support",
                action: {
                  text: "Start Chat",
                  onClick: () =>
                    window.open("https://wa.me/7337369746", "_blank"),
                },
              },
              {
                icon: Mail,
                title: "Email Support",
                desc: "24/7 email response",
                content: (
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=support@stpl.network&su=Inquiry&body=Hello%20Support"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-[#004e92] dark:text-blue-400 font-semibold mt-2"
                  >
                    support@stpl.network
                  </a>
                ),
              },
              {
                icon: Ticket,
                title: "Support Ticket",
                desc: "Create and track issues",
                action: { text: "Raise Ticket", link: "contact.html" },
              },
            ].map((channel, index) => (
              <Card
                key={index}
                className="text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300 dark:bg-card border-none bg-slate-50 dark:bg-slate-900/50"
              >
                <CardContent className="p-8 flex flex-col items-center h-full">
                  <channel.icon className="w-12 h-12 text-[#004e92] dark:text-blue-400 mb-6" />
                  <h3 className="text-2xl font-bold mb-2">{channel.title}</h3>
                  <p className="text-muted-foreground mb-6">{channel.desc}</p>
                  <div className="mt-auto w-full">
                    {channel.content}
                    {channel.action &&
                      (channel.action.onClick ? (
                        <Button
                          onClick={channel.action.onClick}
                          className="w-full bg-[#004e92] hover:bg-[#003b70]"
                        >
                          {channel.action.text}
                        </Button>
                      ) : (
                        <Button
                          asChild
                          className="w-full bg-[#004e92] hover:bg-[#003b70]"
                        >
                          <a href={channel.action.link}>
                            {channel.action.text}
                          </a>
                        </Button>
                      ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Priority Support Services */}
      <section className="py-20 px-5 bg-slate-50 dark:bg-card/50">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#004e92] dark:text-blue-400 mb-12">
            Priority Support Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Zap,
                title: "Emergency Response",
                desc: "Immediate assistance for critical issues with guaranteed response time of 15 minutes or less.",
              },
              {
                icon: Wrench,
                title: "Remote Diagnostics",
                desc: "Advanced remote troubleshooting and quick resolution of technical issues.",
              },
              {
                icon: Users,
                title: "Dedicated Team",
                desc: "Assigned team of engineers familiar with your infrastructure and requirements.",
              },
              {
                icon: Clock,
                title: "24/7 Monitoring",
                desc: "Continuous monitoring of your systems to prevent potential issues.",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="text-center hover:-translate-y-1 hover:shadow-lg transition-all duration-300 dark:bg-card"
              >
                <CardContent className="p-8">
                  <service.icon className="w-10 h-10 text-[#004e92] dark:text-blue-400 mx-auto mb-6" />
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Support Process */}
      <section className="py-20 px-5 bg-background">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-[#004e92] dark:text-blue-400 mb-12">
            Our Support Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Contact Us",
                desc: "Reach out through your preferred channel",
              },
              {
                title: "Issue Analysis",
                desc: "Quick assessment by our expert team",
              },
              { title: "Solution", desc: "Swift implementation of resolution" },
              { title: "Follow-up", desc: "Ensuring complete satisfaction" },
            ].map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-12 h-12 rounded-full bg-[#004e92] text-white flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-md group-hover:scale-110 transition-transform duration-300">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-time Status */}
      <section className="py-20 px-5 bg-slate-50 dark:bg-card/50">
        <div className="max-w-[1200px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#004e92] dark:text-blue-400">
            Support Status
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                icon: Phone,
                title: "Phone Support",
                status: "Available Now",
                link: "tel:+917337369743",
              },
              { icon: MessageCircle, title: "Live Chat", status: "Online" },
              { icon: User, title: "Engineers", status: "On Duty" },
            ].map((status, index) => (
              <Card key={index} className="dark:bg-card">
                <CardContent className="p-6">
                  <status.icon className="w-10 h-10 text-[#004e92] dark:text-blue-400 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-4">{status.title}</h3>
                  <span
                    className={`inline-block px-4 py-1 rounded-full text-sm font-bold text-white ${status.status && status.link ? "bg-green-600 hover:bg-green-700 cursor-pointer" : "bg-green-600"}`}
                  >
                    {status.link ? (
                      <a href={status.link}>{status.status}</a>
                    ) : (
                      status.status
                    )}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default CustomerSupport;
