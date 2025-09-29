interface ButtonProps {
  bgColor?: string;
  textColor?: string;
  borderColor?: string;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  textSize?: string;
  onClick?: () => void;
  text: string;
  width?: string; // new prop for width (e.g., "full", "auto", "w-1/2", etc.)
}

const GenericButton: React.FC<ButtonProps> = ({
  bgColor = "#9268AF", 
  textColor = "#F2E1D3", 
  borderColor = "#9268AF", 
  icon,
  iconPosition = "left", 
  textSize = "base", 
  onClick,
  text,
  width = "auto" // default width
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`bg-[${bgColor}] hover:bg-[${bgColor}] text-[${textColor}] border-[${borderColor}] px-8 py-3 rounded-full font-medium transition-colors text-${textSize} flex items-center justify-center ${width === "full" ? "w-full" : ""}`}
    >
      {icon && iconPosition === "left" && <span className="mr-2">{icon}</span>}
      {text}
      {icon && iconPosition === "right" && <span className="ml-2">{icon}</span>}
    </button>
  );
};

export default GenericButton;
