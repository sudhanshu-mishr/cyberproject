import React from "react";
import { cn } from "./primitives";

interface NavDotsProps {
  total: number;
  active: number;
  onSelect: (index: number) => void;
}

export const NavDots: React.FC<NavDotsProps> = ({ total, active, onSelect }) => {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4">
      {Array.from({ length: total }).map((_, i) => (
        <button
          key={i}
          onClick={() => onSelect(i)}
          className={cn(
            "w-3 h-3 rounded-full transition-all duration-300 border border-white/40",
            active === i 
              ? "bg-orange-500 border-orange-400 scale-125 shadow-[0_0_10px_rgba(249,115,22,0.8)]" 
              : "bg-white/20 hover:bg-white/40"
          )}
          aria-label={`Go to section ${i + 1}`}
        />
      ))}
    </div>
  );
};
