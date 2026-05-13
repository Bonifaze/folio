import { useEffect, useState, useCallback } from "react";

export function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [follower, setFollower] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const handleMouse = useCallback((e: MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY });
  }, []);

  const handleEnter = useCallback(() => setIsHovering(true), []);
  const handleLeave = useCallback(() => setIsHovering(false), []);

  useEffect(() => {
    setIsVisible(true);
    document.addEventListener("mousemove", handleMouse);

    const observer = new MutationObserver(() => {
      document.querySelectorAll("button, a, input, textarea, [data-hover]").forEach((el) => {
        el.addEventListener("mouseenter", handleEnter);
        el.addEventListener("mouseleave", handleLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", handleMouse);
      observer.disconnect();
    };
  }, [handleMouse, handleEnter, handleLeave]);

  useEffect(() => {
    let raf: number;
    const animate = () => {
      setFollower((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }));
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [pos]);

  if (!isVisible) return null;

  return (
    <>
      <div
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        style={{
          left: pos.x - 4,
          top: pos.y - 4,
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#d4a373",
          transition: "width 0.3s, height 0.3s, background 0.3s",
          transform: isHovering ? "scale(2.5)" : "scale(1)",
        }}
      />
      <div
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: follower.x - 20,
          top: follower.y - 20,
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "1.5px solid rgba(212, 163, 115, 0.3)",
          transition: "all 0.15s ease, width 0.3s, height 0.3s, border-color 0.3s",
          transform: isHovering ? "scale(1.5)" : "scale(1)",
          borderColor: isHovering ? "rgba(212, 163, 115, 0.6)" : "rgba(212, 163, 115, 0.3)",
        }}
      />
    </>
  );
}
