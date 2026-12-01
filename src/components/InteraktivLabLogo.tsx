import { useId } from "react";

interface InteraktivLabLogoProps {
  className?: string;
}

/**
 * Colorful bespoke scientific logo for Interaktiv Laboratoriya:
 * vibrant cyan/emerald Erlenmeyer flask with glowing reagent liquid, reaction bubbles,
 * and an orbiting violet/amber molecular ring.
 */
export function InteraktivLabLogo({ className = "h-6 w-6" }: InteraktivLabLogoProps) {
  const uid = useId().replace(/:/g, "");
  const flaskGrad = `lab-flask-${uid}`;
  const liquidGrad = `lab-liquid-${uid}`;
  const orbitGrad = `lab-orbit-${uid}`;

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={flaskGrad} x1="6" y1="3" x2="26" y2="29" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="55%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#0EA5E9" />
        </linearGradient>
        <linearGradient
          id={liquidGrad}
          x1="7"
          y1="16"
          x2="25"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2DD4BF" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient
          id={orbitGrad}
          x1="3"
          y1="12"
          x2="29"
          y2="22"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {/* Molecular orbital ring behind/around the flask */}
      <ellipse
        cx="16"
        cy="18.5"
        rx="13"
        ry="5.2"
        transform="rotate(-18 16 18.5)"
        stroke={`url(#${orbitGrad})`}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.95"
      />

      {/* Flask glass body */}
      <path
        d="M12.2 4.5H19.8M13.5 4.5V11.2L7.3 22.8C6.3 24.7 7.65 27 9.8 27H22.2C24.35 27 25.7 24.7 24.7 22.8L18.5 11.2V4.5"
        fill="#0F172A"
        fillOpacity="0.28"
        stroke={`url(#${flaskGrad})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Glowing emerald-teal reagent liquid inside flask */}
      <path
        d="M10.4 18.4C12.2 17.5 14.1 19.3 16 18.4C17.9 17.5 19.8 19.1 21.6 18.4L23.5 22.1C24.1 23.3 23.25 25.2 21.9 25.2H10.1C8.75 25.2 7.9 23.3 8.5 22.1L10.4 18.4Z"
        fill={`url(#${liquidGrad})`}
      />

      {/* Reaction bubbles */}
      <circle cx="13.5" cy="22.1" r="1.35" fill="#CCFBF1" />
      <circle cx="17.8" cy="23.2" r="1.05" fill="#A7F3D0" />
      <circle cx="15.8" cy="14.2" r="1.2" fill="#38BDF8" />

      {/* Orbiting atom electron */}
      <circle cx="27.2" cy="14.8" r="2.2" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="0.9" />
      <circle cx="5.2" cy="21.9" r="1.8" fill="#EC4899" stroke="#FCE7F3" strokeWidth="0.8" />
    </svg>
  );
}
