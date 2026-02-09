import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Mail, Phone } from "lucide-react";

const PrivacyPolicy = () => {
  return (
    <main className="min-h-screen bg-background text-foreground py-10 px-4 transition-colors duration-300">
      <div className="max-w-[1000px] mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-bold text-[#004e92] dark:text-blue-400">
            STPL Company Norms & Terms
          </h1>
          <div className="h-1 w-20 bg-gradient-to-r from-[#004e92] to-[#00a8e8] mx-auto rounded-full"></div>
        </div>

        {/* ================= Company Norms ================= */}
        <Card className="shadow-lg border-l-4 border-l-[#004e92] dark:border-l-blue-500 hover:-translate-y-1 transition-transform duration-300 dark:bg-card">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-[#004e92] dark:text-blue-400 border-l-4 border-blue-500 pl-4">
              Company Norms
            </h2>
            <ul className="space-y-4">
              {[
                "Respond promptly to emails and messages; provide clear updates.",
                "Be punctual, responsible, and take ownership of your tasks.",
                "Respect colleagues, collaborate, and celebrate team successes.",
                "Maintain a clean, safe, and professional workspace.",
                "Uphold integrity, honesty, and ethical behavior.",
                "Continuously improve skills and contribute to growth.",
                "Follow workplace safety and health policies.",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* ================= Terms & Conditions ================= */}
        <Card className="shadow-lg border-l-4 border-l-[#004e92] dark:border-l-blue-500 hover:-translate-y-1 transition-transform duration-300 dark:bg-card">
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold mb-6 text-[#004e92] dark:text-blue-400 border-l-4 border-blue-500 pl-4">
              Terms & Conditions
            </h2>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>
                  Clients must use our services legally and responsibly.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>
                  Personal data is handled per our{" "}
                  <Link
                    to="/privacy-policy"
                    className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
                  >
                    Privacy Policy
                  </Link>
                  .
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>
                  All content and branding remain the property of STPL.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>
                  STPL is not liable for indirect damages from service use.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>All invoices must be paid in the agreed timeline.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>Disputes will be resolved under Indian law.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-gradient-to-br from-[#004e92] to-[#0077cc] rounded-full p-1 text-white shrink-0">
                  <Check className="w-3 h-3" />
                </div>
                <span>
                  STPL can update these terms anytime; users will be notified.
                </span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <section className="text-center pt-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#004e92] dark:text-blue-400 mb-8 font-serif">
            Wherever you are, we are close to you
          </h2>

          <div className="flex flex-wrap justify-center gap-8 mb-8">
            {/* Left */}
            <div className="min-w-[260px] p-6 bg-white dark:bg-card rounded-xl shadow-md border border-slate-100 dark:border-slate-800">
              <strong className="block text-lg mb-2 text-foreground">
                Business Enquiry
              </strong>
              <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
                <a href="mailto:sales@stpl.network">sales@stpl.network</a>
              </div>
            </div>
            <div className="min-w-[260px] p-6 bg-white dark:bg-card rounded-xl shadow-md border border-slate-100 dark:border-slate-800">
              <strong className="block text-lg mb-2 text-foreground">
                Support
              </strong>
              <div className="flex items-center justify-center gap-2 text-muted-foreground hover:text-blue-600 transition-colors">
                <Mail className="w-5 h-5" />
                <a href="mailto:support@stpl.network">support@stpl.network</a>
              </div>
            </div>
          </div>

          {/* CENTER */}
          <div className="space-y-2 text-muted-foreground">
            <p className="flex items-center justify-center gap-2 flex-wrap">
              <span>Contact us at</span>
              <Mail className="w-4 h-4" />
              <a
                href="mailto:admin@stpl.network"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                admin@stpl.network
              </a>
            </p>
            <p className="flex items-center justify-center gap-2 flex-wrap">
              <Phone className="w-4 h-4" />
              <a
                href="tel:04045474747"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                040-45474747
              </a>
              <span className="text-slate-300">|</span>
              <Phone className="w-4 h-4" />
              <a
                href="tel:+919515999449"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                +91 9515999449
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
