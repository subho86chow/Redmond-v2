import { ReactNode, HTMLAttributes, MouseEventHandler } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  id?: string;
  intensity?: "low" | "medium" | "high";
  glowColor?: "red" | "blush" | "neutral" | "none";
  interactive?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
}

export default function GlassCard({
  children,
  className = "",
  id,
  intensity = "medium",
  glowColor = "neutral",
  interactive = true,
  onClick,
  ...props
}: GlassCardProps) {
  // Define backdrop blur and backgrounds based on requested intensity
  // Dark glass effect matching navbar: translucent black with backdrop blur
  const blurMap = {
    low: "bg-white/20 backdrop-blur-xl border-white/30",
    medium: "bg-white/10 backdrop-blur-2xl border-white/40",
    high: "bg-white/20 backdrop-blur-2xl border-white/30",
  };

  // Define glow colors — subtle shadow depth
  const glowMap = {
    red: "shadow-md shadow-primary-red/10",
    blush: "shadow-md shadow-soft-coral/10",
    neutral: "shadow-md shadow-black/10",
    none: "shadow-none",
  };

  const interactiveStyles = interactive
    ? "transition-all duration-300 hover:-translate-y-1 hover:shadow-md cursor-pointer"
    : "transition-all duration-300";

  return (
    <div
      id={id}
      onClick={onClick}
      className={`
        relative 
        rounded-2xl 
        border-[0.1px]
        ${blurMap[intensity]} 
        ${glowMap[glowColor]} 
        ${interactiveStyles} 
        overflow-hidden
        ${className}
      `}
      {...props}
    >
      {/* Content slot */}
      <div className="relative z-10 h-full w-full">{children}</div>
    </div>
  );
}
