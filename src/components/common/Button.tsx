// src/components/common/Button.tsx
import React from "react";
import { Button as ShadcnButton } from "@/components/ui/button";

interface ButtonProps {
  text: string;
  variant: "primary" | "secondary";
  href: string;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ text, variant, href, className }) => {
  const mapVariant = (v: string) => {
    if (v === "primary") return "default"; // or "secondary" depending on design
    if (v === "secondary") return "outline";
    return "default";
  };

  return (
    <ShadcnButton
      variant={mapVariant(variant) as any}
      className={className}
      asChild
    >
      <a href={href}>{text}</a>
    </ShadcnButton>
  );
};

export default Button;
