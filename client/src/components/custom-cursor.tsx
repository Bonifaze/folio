import { useEffect, useState } from "react";
import { useCursor } from "@/hooks/use-cursor";

export function CustomCursor() {
  const { mousePosition, isHovering } = useCursor();
  const [followerPosition, setFollowerPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const animateFollower = () => {
      setFollowerPosition((prev) => ({
        x: prev.x + (mousePosition.x - prev.x) * 0.15,
        y: prev.y + (mousePosition.y - prev.y) * 0.15,
      }));
      requestAnimationFrame(animateFollower);
    };

    const animationId = requestAnimationFrame(animateFollower);
    return () => cancelAnimationFrame(animationId);
  }, [mousePosition]);

  useEffect(() => {
    document.body.classList.toggle("cursor-hover", isHovering);
  }, [isHovering]);

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          left: `${mousePosition.x}px`,
          top: `${mousePosition.y}px`,
        }}
      />
      <div
        className="cursor-follower"
        style={{
          left: `${followerPosition.x}px`,
          top: `${followerPosition.y}px`,
        }}
      />
    </>
  );
}
