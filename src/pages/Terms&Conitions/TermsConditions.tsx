import { Card, CardContent } from "@/components/ui/card";
import {
  AlertCircle,
  FileText,
  Lock,
  Globe,
  CreditCard,
  Scale,
  Phone,
} from "lucide-react";

const TermsConditions = () => {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* HERO SECTION */}
      <section className="py-20 px-5 text-center bg-gradient-to-br from-[#0f4c75] to-[#3282b8] dark:from-slate-900 dark:to-[#002b5c] text-white">
        <div className="max-w-[800px] mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Sudhana Telecommunications Pvt Ltd
          </h1>
          <p className="text-lg md:text-xl text-slate-100 opacity-90">
            Your trusted partner for{" "}
            <strong className="text-white">
              High-Speed Internet, Cloud, and Secure Telecom Solutions
            </strong>
            .
          </p>
        </div>
      </section>

      {/* TERMS */}
      <section className="py-16 px-5 bg-slate-50 dark:bg-background">
        <div className="max-w-[1100px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold flex items-center justify-center gap-3 mb-4 text-[#004e92] dark:text-blue-400">
              <FileText className="w-8 h-8" /> Terms & Conditions
            </h2>
            <p className="text-muted-foreground text-lg">
              Please read these Terms & Conditions carefully before using
              <strong> Sudhana Telecommunications Pvt Ltd (STPL)</strong>{" "}
              services.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Customers must provide accurate personal information.",
              "STPL may modify or suspend services due to maintenance or legal needs.",
              "Late payments may lead to service suspension.",
              "Illegal usage, hacking, spamming, or malware is prohibited.",
              "Content must comply with copyright and local laws.",
              "Service availability may vary due to network conditions.",
              "Customers must protect account credentials.",
              "Disputes fall under Hyderabad jurisdiction.",
              "STPL may update these terms periodically.",
              "Non-compliance may lead to termination.",
              "Customers indemnify STPL against misuse claims.",
              "Continued usage confirms acceptance of these terms.",
            ].map((text, index) => (
              <Card
                key={index}
                className="h-full border-l-4 border-l-[#3282b8] dark:border-l-blue-500 shadow-sm hover:shadow-md transition-shadow dark:bg-card"
              >
                <CardContent className="p-4">
                  <p className="text-sm md:text-base text-foreground">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <details className="mt-8 group rounded-lg bg-blue-50 dark:bg-card border border-blue-100 dark:border-slate-800 p-4 open:bg-blue-100 dark:open:bg-slate-800 transition-all duration-300">
            <summary className="cursor-pointer font-bold text-lg text-[#004e92] dark:text-blue-400 flex items-center gap-2 select-none group-open:mb-4">
              <AlertCircle className="w-5 h-5" /> Key Highlights
            </summary>
            <ul className="space-y-2 pl-7 list-disc text-muted-foreground">
              <li>Accurate personal information required</li>
              <li>Transparent billing</li>
              <li>Usage data collected responsibly</li>
              <li>Indian legal jurisdiction</li>
            </ul>
          </details>
        </div>
      </section>

      {/* ADDITIONAL SECTIONS */}
      <div className="max-w-[1100px] mx-auto px-5 pb-20 space-y-12">
        {/* PRIVACY */}
        <section className="bg-white dark:bg-card rounded-xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-4 text-[#004e92] dark:text-blue-400">
            <Lock className="w-6 h-6" /> Privacy Policy
          </h2>
          <p className="text-muted-foreground">
            STPL protects your personal data using industry-grade encryption.
            Read our{" "}
            <a
              href="/privacy"
              className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
            >
              Privacy Policy
            </a>
            .
          </p>
        </section>

        {/* AUP */}
        <section className="bg-white dark:bg-card rounded-xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-4 text-[#004e92] dark:text-blue-400">
            <Globe className="w-6 h-6" /> Acceptable Use Policy
          </h2>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>No spamming or phishing</li>
            <li>No hacking or exploits</li>
            <li>Respect community standards</li>
          </ul>
        </section>

        {/* BILLING */}
        <section className="bg-white dark:bg-card rounded-xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-4 text-[#004e92] dark:text-blue-400">
            <CreditCard className="w-6 h-6" /> Billing & Payments
          </h2>
          <p className="text-muted-foreground">
            Payments must follow the billing cycle. Late payments may suspend
            services.
          </p>
        </section>

        {/* LEGAL */}
        <section className="bg-white dark:bg-card rounded-xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-4 text-[#004e92] dark:text-blue-400">
            <Scale className="w-6 h-6" /> Legal & Jurisdiction
          </h2>
          <p className="text-muted-foreground">
            Governed under Indian law with Hyderabad jurisdiction.
          </p>
        </section>

        {/* CONTACT */}
        <section className="bg-white dark:bg-card rounded-xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-bold flex items-center gap-3 mb-4 text-[#004e92] dark:text-blue-400">
            <Phone className="w-6 h-6" /> Contact Us
          </h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-center gap-2">
              <span className="font-semibold text-foreground">Email:</span>
              <a
                href="mailto:support@stpl.network"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                support@stpl.network
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className="font-semibold text-foreground">Phone:</span>
              <a
                href="tel:+917337369746"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                +91-7337369746
              </a>
            </li>
            <li className="flex items-center gap-2">
              <span className="font-semibold text-foreground">Location:</span>{" "}
              Hyderabad, Telangana
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
};

export default TermsConditions;
