import { useEffect, useRef, useState } from "react";
import ActionBubble from "./ActionBubble";
import ReactMarkdown from "react-markdown";

interface ReaderProps {
  markdown: string;
}

export default function ReaderPage({ markdown }: ReaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selection, setSelection] = useState<string>("");
  const [coords, setCoords] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const selectionTimeoutRef = useRef<number>();

  // Imporved selection handler
  const handleSelection = () => {
    const sel = window.getSelection();
    const text = sel?.toString().trim() || "";

    if (text.length > 3) {
      // Get the position from the first range
      const range = sel!.getRangeAt(0);
      const rect = range.getBoundingClientRect();

      // Get container position for relative positioning
      const containerRect = containerRef.current?.getBoundingClientRect();

      if (containerRect) {
        setCoords({
          x: rect.left - containerRect.left + rect.width / 2,
          y: rect.top - containerRect.top - 45, // Position above selection
        });
      }

      setSelection(text);
      setBubbleVisible(true);

      // Telemetry - future hook
      console.log("Selection captured:", {
        text: text.substring(0, 50) + "...",
        length: text.length,
        timestamp: new Date().toISOString(),
      });
    } else {
      setBubbleVisible(false);
    }
  };

  // Clean up selection when clicking outisde
  const handleClickOutside = (e: MouseEvent) => {
    if (!containerRef.current?.contains(e.target as Node)) {
      window.getSelection()?.removeAllRanges();
      setBubbleVisible(false);
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Use mouseup for more reliable selection detection
    container.addEventListener("mouseup", handleSelection);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      container.removeEventListener("mouseup", handleSelection);
      document.removeEventListener("mousedown", handleClickOutside);
      if (selectionTimeoutRef.current) {
        clearTimeout(selectionTimeoutRef.current);
      }
    };
  }, []);

  const handleAction = (type: string) => {
    // Telemetry for actions
    console.log("Action triggered:", {
      type,
      selection: selection.substring(0, 100),
      timestamp: new Date().toISOString(),
    });

    if (type === "hide") {
      setBubbleVisible(false);
    } else {
      // Future AI integration points
      console.log(`${type.toUpperCase()} action for: "${selection}`);
      // Here you would integrate with your AI services
      setBubbleVisible(false);
    }
  };

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        maxWidth: "800px",
        margin: "0 auto",
        padding: "2rem",
        lineHeight: "1.6",
        fontFamily: "system-ui, sans-serif",
       
        color: "#1a1a1a", // High contrast dark gray for readability
        fontSize: "16px",
        backgroundColor: "#ffffff"

      }}
    >
      <div className="reader-content">
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>

      <ActionBubble
        x={coords.x}
        y={coords.y}
        visible={bubbleVisible}
        onAction={handleAction}
      />
    </div>
  );
}
