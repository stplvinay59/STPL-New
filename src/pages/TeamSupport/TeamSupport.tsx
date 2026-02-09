import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const TeamSupport = () => {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* ================= TEAM SECTION ================= */}
      <section className="py-20 px-5 bg-slate-50 dark:bg-background text-center">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#004e92] dark:text-blue-400">
            Meet Our Team
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-[800px] mx-auto">
            Our dedicated professionals work together to deliver innovative
            solutions and excellent service.
          </p>

          <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 justify-center">
            {[
              { name: "Naveen", role: "Techno Commercial Manager" },
              { name: "Yuva Narasimha", role: "NOC Support Head" },
              { name: "Naathan", role: "Support Manager" },
              { name: "Aditya", role: "Assistant Manager" },
            ].map((member, index) => (
              <Card
                key={index}
                className="hover:-translate-y-2 hover:shadow-xl transition-all duration-300 overflow-hidden dark:bg-card"
              >
                <CardContent className="p-0">
                  <div className="w-full aspect-square overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                      src="/assets/images/avatar.jpg"
                      alt={member.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-1 text-foreground">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {member.role}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-20 px-5 bg-white dark:bg-card/50">
        <div className="max-w-[600px] mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#004e92] dark:text-blue-400">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            Have a question or request? Fill out the form below, and our team
            will respond promptly.
          </p>

          <Card className="shadow-lg border-t-4 border-t-[#004e92] dark:border-t-blue-500 dark:bg-card">
            <CardContent className="p-8 text-left">
              <form
                action="mailto:admin@stpl.network"
                method="post"
                encType="text/plain"
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Full Name
                  </label>
                  <Input
                    type="text"
                    id="name"
                    name="Name"
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Email Address
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="Email"
                    placeholder="Your email"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="subject"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Subject
                  </label>
                  <Input
                    type="text"
                    id="subject"
                    name="Subject"
                    placeholder="Subject"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Message / Request
                  </label>
                  <textarea
                    id="message"
                    name="Message"
                    placeholder="Write your message here..."
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#004e92] hover:bg-[#003b70] text-white font-semibold rounded-md py-6 text-lg transition-transform hover:-translate-y-1"
                >
                  Send Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
};

export default TeamSupport;
