import { useEffect, useRef, useState } from "react";
import "./ScrollReveal.css";

function ScrollReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
}) {
  const revealRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = revealRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={revealRef}
      className={`
        scroll-reveal
        scroll-reveal-${direction}
        ${isVisible ? "scroll-reveal-visible" : ""}
        ${className}
      `}
      style={{
        "--reveal-delay": `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;