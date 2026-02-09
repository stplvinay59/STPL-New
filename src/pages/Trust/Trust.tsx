import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Building, Scale } from "lucide-react";

const Trust: React.FC = () => {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* TRUST HERO */}
      <section
        className="relative flex items-center justify-center text-center px-5 py-[100px] min-h-[80vh] bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(77, 77, 78, 0.4), rgba(3, 6, 28, 0.9)), url('/assets/images/Trust-Hands.jpg')`,
        }}
      >
        <div className="max-w-[1200px] mx-auto z-10 text-white">
          <h1 className="text-[2.5rem] md:text-[3.5rem] font-bold mb-4 leading-tight">
            Enablement Starts With Trust
          </h1>
          <p className="max-w-[800px] mx-auto mb-8 text-[1.1rem] md:text-[1.2rem] text-slate-200">
            At Sudhana Telecommunications Pvt Ltd (STPL), we earn trust through
            security, compliance, and privacy-driven telecom solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <Button
              size="lg"
              className="bg-[#004e92] hover:bg-[#003b70] text-white border-2 border-[#004e92] text-lg px-8 py-6 rounded-lg transition-transform hover:-translate-y-1"
            >
              <a href="#request-demo">Request a Demo</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-2 border-white hover:bg-white hover:text-[#004e92] text-lg px-8 py-6 rounded-lg transition-colors"
            >
              <a href="#download-security">Download Security Overview</a>
            </Button>
          </div>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="py-[60px] md:py-[80px] px-5 bg-white dark:bg-card/50 text-center">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-[#004e92] dark:text-blue-400 mb-2">
            Compliance
          </h2>
          <p className="text-muted-foreground mb-10">
            We follow strict regulatory and security standards.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <Card className="hover:-translate-y-2 transition-transform duration-300 shadow-lg border-none bg-slate-50 dark:bg-card">
              <CardContent className="p-8 flex flex-col items-center">
                <Shield className="w-12 h-12 text-[#004e92] dark:text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-foreground">
                  Secure Network
                </h3>
                <p className="text-muted-foreground">
                  Encrypted and resilient infrastructure.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:-translate-y-2 transition-transform duration-300 shadow-lg border-none bg-slate-50 dark:bg-card">
              <CardContent className="p-8 flex flex-col items-center">
                <Building className="w-12 h-12 text-[#004e92] dark:text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-foreground">
                  DOT Compliant
                </h3>
                <p className="text-muted-foreground">
                  Aligned with Department of Telecommunications.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:-translate-y-2 transition-transform duration-300 shadow-lg border-none bg-slate-50 dark:bg-card">
              <CardContent className="p-8 flex flex-col items-center">
                <Scale className="w-12 h-12 text-[#004e92] dark:text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2 text-foreground">
                  TRAI Aligned
                </h3>
                <p className="text-muted-foreground">
                  Ensuring fairness and privacy.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* TRUST CONNECTION */}
      <section className="py-[60px] md:py-[80px] px-5 bg-slate-50 dark:bg-background">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-[#004e92] dark:text-blue-400 mb-4">
              Trusted Connections
            </h2>
            <p className="text-lg text-muted-foreground">
              Reliable, secure, and high-performance connectivity.
            </p>
          </div>

          <div className="w-full rounded-2xl overflow-hidden shadow-xl">
            <video
              src="/assets/videos/Trust-Video.mp4"
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-[100px] px-5 text-center bg-gradient-to-br from-[#f9fafc] to-[#e6f0ff] dark:from-slate-900 dark:to-[#002b5c]">
        <div className="max-w-[800px] mx-auto">
          <h2 className="text-[2rem] md:text-[2.5rem] font-bold text-foreground mb-8">
            See How STPL Can Help You Connect Faster
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            <Button
              size="lg"
              className="bg-[#004e92] hover:bg-[#003b70] text-white rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
            >
              <a href="#request-demo">Request Demo</a>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white hover:bg-slate-100 text-[#004e92] border border-[#004e92] rounded-full px-8 py-6 text-lg shadow-sm hover:shadow-md transition-all dark:bg-slate-800 dark:text-white dark:border-slate-700 dark:hover:bg-slate-700"
            >
              <a href="/contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Trust;
