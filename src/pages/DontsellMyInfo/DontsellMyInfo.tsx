import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

const DontsellMyInfo: React.FC = () => {
  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300 py-12 px-4">
      <div className="max-w-[900px] mx-auto">
        <Card className="shadow-lg border-t-4 border-t-[#004e92] dark:border-t-blue-500 dark:bg-card">
          <CardContent className="p-8 md:p-12">
            <div className="text-center mb-8">
              <h1 className="text-3xl md:text-4xl font-bold text-[#004e92] dark:text-blue-400 mb-4">
                Do Not Sell My Personal Information
              </h1>
              <div className="h-1 w-20 bg-gradient-to-r from-[#004e92] to-[#00a8e8] mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6 text-lg text-muted-foreground mb-8 text-center md:text-left">
              <p>
                At STPL, we respect your privacy and are committed to protecting
                your personal information. If you are a California resident, you
                have the right to request that we do not sell your personal
                information to third parties.
              </p>
              <p>
                Please use the form below to submit your request. We will
                process your request promptly and ensure your information is not
                sold.
              </p>
            </div>

            <form
              className="space-y-6 max-w-[600px] mx-auto"
              action="#"
              method="POST"
            >
              <div className="space-y-2">
                <label
                  htmlFor="dnsmi-name"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Full Name
                </label>
                <Input
                  type="text"
                  id="dnsmi-name"
                  name="name"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="dnsmi-email"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Email Address
                </label>
                <Input
                  type="email"
                  id="dnsmi-email"
                  name="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="dnsmi-text"
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  Enter your Text
                </label>
                <Input
                  type="text"
                  id="dnsmi-text"
                  placeholder="Enter your text"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-[#004e92] hover:bg-[#003b70] text-white font-semibold rounded-md py-6 text-lg transition-transform hover:-translate-y-1"
              >
                Submit Request
              </Button>
            </form>

            <p className="text-center text-sm text-muted-foreground mt-8">
              Note: Your information will be handled according to our{" "}
              <Link
                to="/privacy-policy"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                Privacy Policy
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default DontsellMyInfo;
