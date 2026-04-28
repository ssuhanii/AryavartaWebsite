import React from "react";

interface TooltipProps {
  content: string;
  x: number;
  y: number;
  visible: boolean;
}

const TooltipComponent: React.FC<TooltipProps> = ({
  content,
  x,
  y,
  visible,
}) => {
  if (!visible || !content) return null;

  // ✅ FIXED: Smart positioning to prevent tooltip from going out of viewport
  const getTooltipStyle = () => {
    const tooltipWidth = 300; // Approximate tooltip width
    const tooltipHeight = 80; // Approximate tooltip height
    const padding = 16; // Padding from screen edges

    let adjustedX = x;
    let adjustedY = y;

    // Check if tooltip goes off the right edge
    if (x + tooltipWidth > window.innerWidth - padding) {
      adjustedX = window.innerWidth - tooltipWidth - padding;
    }

    // Check if tooltip goes off the left edge
    if (adjustedX < padding) {
      adjustedX = padding;
    }

    // Check if tooltip goes off the top edge
    if (y - tooltipHeight < padding) {
      adjustedY = y + 40; // Show below cursor instead
    } else {
      adjustedY = y - 10; // Show above cursor
    }

    // Check if tooltip goes off the bottom edge
    if (adjustedY + tooltipHeight > window.innerHeight - padding) {
      adjustedY = window.innerHeight - tooltipHeight - padding;
    }

    return {
      left: `${adjustedX}px`,
      top: `${adjustedY}px`,
      transform:
        y - tooltipHeight < padding ? "translateY(0)" : "translateY(-100%)",
    };
  };

  return (
    <div
      className="fixed bg-gradient-to-r from-slate-800 to-slate-700 text-white p-4 rounded-lg border border-yellow-400/30 shadow-xl z-[9999] pointer-events-none max-w-xs"
      style={getTooltipStyle()}
    >
      {/* ✅ Enhanced tooltip design */}
      <div className="relative">
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

        {/* Content */}
        <div className="text-sm font-medium leading-relaxed whitespace-pre-line">
          {content}
        </div>

        {/* Subtle glow effect */}
        <div className="absolute -inset-1 bg-yellow-400/10 rounded-lg -z-10 blur-sm"></div>
      </div>

      {/* ✅ Arrow indicator (optional) */}
      <div className="absolute w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-700 left-1/2 transform -translate-x-1/2 top-full"></div>
    </div>
  );
};

export default TooltipComponent;
