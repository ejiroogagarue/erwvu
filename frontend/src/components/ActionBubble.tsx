// Components/ActionBubble.tsx
import { useEffect, useRef } from "react";

interface ActionBubbleProps {
  x: number;
  y: number;
  visible: boolean;
  onAction: (type: string) => void;
}

export default function ActionBubble({
  x,
  y,
  visible,
  onAction,
}: ActionBubbleProps) {
  const ref = useRef<HTMLDivElement>(null);

  // Adjust position to keep bubble in viewport
  useEffect(() => {
    if (visible && ref.current) {
      const bubble = ref.current;
      const rect = bubble.getBoundingClientRect();
      
      // Viewport boundaries
      const viewportMargin = 10;
      
      // Check right edge
      if (rect.right > window.innerWidth - viewportMargin) {
        bubble.style.left = `${x - rect.width}px`;
      }
      
      // Check left edge
      if (rect.left < viewportMargin) {
        bubble.style.left = `${viewportMargin}px`;
      }
    }
  }, [visible, x, y]);

  if (!visible) return null;

  return (
    <div
      ref={ref}
      style={{
        position: "absolute",
        top: Math.max(10, y), // Don't go above top of container
        left: x,
        background: "#ffeb3b", // Bright yellow background
        border: "1px solid #ffd600", // Slightly darker yellow border
        borderRadius: "12px",
        padding: "8px 12px",
        display: "flex",
        gap: "8px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        zIndex: 1000,
        fontSize: "0.875rem",
        transform: "translateX(-50%)",
        transition: "all 0.2s ease-out",
      }}
    >
      <button 
        onClick={() => onAction("summarize")}
        style={{
          padding: "6px 12px",
          border: "none",
          borderRadius: "6px",
          background: "rgba(255, 255, 255, 0.9)", // Semi-transparent white
          cursor: "pointer",
          fontSize: "0.8rem",
          fontWeight: "600",
          color: "#1a1a1a", // Dark text for contrast
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 1)";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.9)";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Summarize
      </button>
      <button 
        onClick={() => onAction("explain")}
        style={{
          padding: "6px 12px",
          border: "none",
          borderRadius: "6px",
          background: "rgba(255, 255, 255, 0.9)",
          cursor: "pointer",
          fontSize: "0.8rem",
          fontWeight: "600",
          color: "#1a1a1a",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 1)";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.9)";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Explain
      </button>
      <button 
        onClick={() => onAction("simplify")}
        style={{
          padding: "6px 12px",
          border: "none",
          borderRadius: "6px",
          background: "rgba(255, 255, 255, 0.9)",
          cursor: "pointer",
          fontSize: "0.8rem",
          fontWeight: "600",
          color: "#1a1a1a",
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 1)";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.9)";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Simplify
      </button>
      <button 
        onClick={() => onAction("hide")}
        style={{
          padding: "6px 8px",
          border: "none",
          borderRadius: "6px",
          background: "rgba(255, 255, 255, 0.9)",
          cursor: "pointer",
          fontSize: "0.8rem",
          fontWeight: "600",
          color: "#d32f2f", // Red color for close to indicate action
          transition: "all 0.2s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 1)";
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255, 255, 255, 0.9)";
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        ×
      </button>
    </div>
  );
}