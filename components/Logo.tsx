"use client";

import { motion } from "framer-motion";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  animated?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { icon: 32, text: "text-lg" },
  md: { icon: 48, text: "text-xl" },
  lg: { icon: 64, text: "text-2xl" },
  xl: { icon: 96, text: "text-4xl" },
};

export default function Logo({ size = "md", showText = true, animated = false, className = "" }: LogoProps) {
  const { icon: iconSize, text: textSize } = sizeMap[size];

  const LogoSVG = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flex-shrink-0"
    >
      {/* Outer arch frame */}
      <path
        d="M10 90V45C10 25 30 10 50 10C70 10 90 25 90 45V90"
        stroke="#D4AF37"
        strokeWidth="3"
        fill="none"
      />

      {/* Inner arch */}
      <path
        d="M20 90V50C20 32 33 20 50 20C67 20 80 32 80 50V90"
        stroke="#D4AF37"
        strokeWidth="2"
        fill="none"
      />

      {/* Central dome */}
      <ellipse
        cx="50"
        cy="45"
        rx="18"
        ry="15"
        stroke="#D4AF37"
        strokeWidth="2"
        fill="none"
      />

      {/* Dome top finial */}
      <circle cx="50" cy="28" r="4" fill="#D4AF37" />
      <line x1="50" y1="32" x2="50" y2="38" stroke="#D4AF37" strokeWidth="2" />

      {/* Left minaret */}
      <rect x="12" y="55" width="8" height="35" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
      <path d="M12 55L16 48L20 55" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
      <circle cx="16" cy="45" r="3" fill="#D4AF37" />

      {/* Right minaret */}
      <rect x="80" y="55" width="8" height="35" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
      <path d="M80 55L84 48L88 55" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
      <circle cx="84" cy="45" r="3" fill="#D4AF37" />

      {/* Central entrance arch */}
      <path
        d="M38 90V70C38 62 43 58 50 58C57 58 62 62 62 70V90"
        stroke="#D4AF37"
        strokeWidth="2"
        fill="none"
      />

      {/* Decorative stars */}
      <circle cx="30" cy="65" r="2" fill="#D4AF37" />
      <circle cx="70" cy="65" r="2" fill="#D4AF37" />
      <circle cx="50" cy="75" r="1.5" fill="#D4AF37" />

      {/* Base line */}
      <line x1="5" y1="90" x2="95" y2="90" stroke="#D4AF37" strokeWidth="2" />

      {/* Decorative elements on dome */}
      <path d="M40 45L50 38L60 45" stroke="#D4AF37" strokeWidth="1" fill="none" />
    </svg>
  );

  const content = (
    <div className={`flex items-center gap-2 ${className}`}>
      {LogoSVG}
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className={`font-bold text-[#D4AF37] font-[family-name:var(--font-playfair)] ${textSize}`}>
            Lahore Shahi Qila
          </span>
          {size !== "sm" && (
            <span className="text-[#F5E6C8]/80 text-xs tracking-[0.2em] uppercase">
              Restaurant
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}
