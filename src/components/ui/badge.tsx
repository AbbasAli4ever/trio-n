interface BadgeProps {
  variant?: "outline" | "filled"; // Badge style variant
  className?: string; // Additional custom className
  borderColor?: string; // Border color for "outline" variant
  textColor?: string; // Text color
  rounded?: string; // Custom rounding for corners
  children: React.ReactNode; // Badge content
}

const Badge: React.FC<BadgeProps> = ({
  variant = "filled", // Default variant is "filled"
  className = "",
  borderColor = "", // Default border color for "outline"
  textColor = "white", // Default text color for "filled"
  rounded = "full", // Default rounded corners (you can change this to sm, lg, etc.)
  children
}) => {
  const variantStyles =
    variant === "outline"
      ? `border-2 border-${borderColor} text-${textColor}`
      : `bg-${borderColor} text-${textColor}`; // Add styles for filled

  return (
    <span
      className={`px-4 py-2 rounded-${rounded} text-sm font-medium transition-all duration-200 ${variantStyles} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
