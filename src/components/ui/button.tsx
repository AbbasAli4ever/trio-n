// components/GenericButton.tsx
import React from "react";

interface ButtonProps {
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  textSize?: "sm" | "base" | "lg" | "xl" | string;
  onClick?: () => void;
  text: string;
  width?: "full" | "auto" | string; // accepts tailwind widths too (e.g., "w-1/2")
  height?: "auto" | string;         // NEW: accepts tailwind height classes (e.g., "h-12")
  className?: string;               // allow extra classes (shadows, etc.)
  disabled?: boolean;
}

const sizeClass = (textSize?: string) => {
  switch (textSize) {
    case "sm": return "text-sm";
    case "lg": return "text-lg";
    case "xl": return "text-xl";
    case "base":
    default: return "text-base";
  }
};

const widthClass = (width?: string) => {
  if (!width || width === "auto") return "";
  if (width === "full") return "w-full";
  return width; // pass-through for custom classes like "w-1/2"
};

const heightClass = (height?: string) => {
  if (!height || height === "auto") return "";
  return height; // pass-through for custom classes like "h-12"
};

const GenericButton: React.FC<ButtonProps> = ({
  bgColor = "#9268AF",
  textColor = "#F2E1D3",
  borderColor = "#9268AF",
  icon,
  iconPosition = "left",
  textSize = "base",
  onClick,
  text,
  width = "auto",
  height = "auto", // NEW default
  className = "",
  disabled = false,
}) => {
  // If a fixed height is provided, drop vertical padding to avoid layout conflicts
  const verticalPadding = height && height !== "auto" ? "py-0" : "py-3";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        backgroundColor: bgColor,
        color: textColor,
        borderColor: borderColor,
      }}
      className={[
        "rounded-full px-8 font-medium transition-opacity",
        "border",
        sizeClass(textSize),
        widthClass(width),
        heightClass(height),
        verticalPadding,
        disabled ? "opacity-50 cursor-not-allowed" : "hover:opacity-90",
        "flex items-center justify-center",
        className,
      ].join(" ")}
    >
      {icon && iconPosition === "left" && <span className="mr-2">{icon}</span>}
      {text}
      {icon && iconPosition === "right" && <span className="ml-2">{icon}</span>}
    </button>
  );
};

export default GenericButton;
