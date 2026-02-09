import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";


const Contact = () => {
  return (
    <main className="font-sans text-slate-900 dark:text-slate-100 bg-white dark:bg-background transition-colors duration-300">
      {/* ================= Contact Section ================= */}
      <section className="py-[60px] px-5 bg-gradient-to-br from-white to-[#eef2f6] dark:from-background dark:to-slate-900/50">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left Section */}
          <div className="flex-1 py-10 lg:py-16 text-center lg:text-left">
            <button
              className="inline-block px-7 py-3 rounded-full bg-[#004e92] dark:bg-[#2ec4ff] text-white font-semibold mb-8 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
              type="button"
            >
              Contact Us
            </button>

            <h1 className="text-[2.2rem] md:text-[2.6rem] font-bold text-[#003366] dark:text-white mb-6 leading-tight">
              We’d love to hear from you
            </h1>

            <p className="text-[1.1rem] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[500px] mx-auto lg:mx-0">
              Have a general inquiry about STPL or need quick support? We’re
              here to help.
            </p>
          </div>

          {/* Right Section (Form) */}
          <div className="flex-1 bg-white dark:bg-card p-8 md:p-10 rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border border-slate-100 dark:border-slate-800">
            <h2 className="text-[1.8rem] font-bold text-[#003366] dark:text-white mb-8">
              Tell us how we can help
            </h2>

            <form className="flex flex-col gap-6">
              {/* Inquiry Type */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="inquiry"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  Inquiry Type
                </label>
                <select
                  id="inquiry"
                  name="inquiry"
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6600] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">Select</option>
                  <option value="general">General</option>
                  <option value="support">Support</option>
                  <option value="sales">Sales</option>
                </select>
              </div>

              {/* Name */}
              <div className="flex flex-col md:flex-row gap-5">
                <div className="flex-1 flex flex-col gap-2">
                  <label
                    htmlFor="firstName"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    First Name
                  </label>
                  <Input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    className="focus-visible:ring-[#ff6600]"
                  />
                </div>

                <div className="flex-1 flex flex-col gap-2">
                  <label
                    htmlFor="lastName"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Last Name
                  </label>
                  <Input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    className="focus-visible:ring-[#ff6600]"
                  />
                </div>
              </div>

              {/* Contact */}
              <div className="flex flex-col md:flex-row gap-5">
                <div className="flex-1 flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="focus-visible:ring-[#ff6600]"
                  />
                </div>

                <div className="flex-1 flex flex-col gap-2">
                  <label
                    htmlFor="phone"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Phone
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="focus-visible:ring-[#ff6600]"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="message"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6600] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-y"
                />
              </div>

              <Button
                type="submit"
                className="mt-2 text-lg font-semibold bg-[#004e92] hover:bg-[#003366] dark:bg-[#2ec4ff] dark:hover:bg-[#00b4ff] text-white rounded-full py-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                Submit
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= Middle Section ================= */}
      <section className="py-20 px-5 text-center bg-white dark:bg-background">
        <h1 className="text-[1.8rem] md:text-[2.2rem] font-bold text-[#003366] dark:text-white mb-10">
          Wherever you are, we are close to you
        </h1>

        <div className="flex flex-wrap justify-center gap-10 md:gap-16">
          <div className="flex flex-col items-center">
            <strong className="block text-[#003366] dark:text-[#2ec4ff] text-lg mb-2">
              Business Enquiry
            </strong>
            <a
              href="mailto:sales@stpl.network"
              className="text-[#ff6600] font-semibold hover:underline text-lg"
            >
              sales@stpl.network
            </a>
          </div>

          <div className="flex flex-col items-center">
            <strong className="block text-[#003366] dark:text-[#2ec4ff] text-lg mb-2">
              Support
            </strong>
            <a
              href="mailto:support@stpl.network"
              className="text-[#ff6600] font-semibold hover:underline text-lg"
            >
              support@stpl.network
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
