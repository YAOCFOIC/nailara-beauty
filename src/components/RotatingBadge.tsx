import { Sparkle } from "./Icons";
import { cn } from "../lib/utils";

export function RotatingBadge({ className }: { className?: string }) {
  return (
    <div className={cn("rotating-badge", className)} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full text-gold">
        <defs>
          <path
            id="nailara-badge-path"
            d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"
            fill="none"
          />
        </defs>
        <text fill="currentColor" fontSize="6.9" letterSpacing="2.1" fontFamily="Jost, sans-serif">
          <textPath href="#nailara-badge-path" startOffset="0">
            HAIR + MAKEUP · PEMBROKE PINES · NAILARA ·
          </textPath>
        </text>
      </svg>
      <Sparkle className="relative h-6 w-6 text-gold" />
    </div>
  );
}
