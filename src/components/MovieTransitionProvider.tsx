import { createContext, type ReactNode, useContext, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

type TransitionPhase = "idle" | "closing" | "closed" | "opening";

type MovieTransitionContextValue = {
  closeCurtainsAndNavigate: (href: string) => void;
};

const MovieTransitionContext = createContext<MovieTransitionContextValue | null>(null);

export function MovieTransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const targetRef = useRef<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeCurtainsAndNavigate = (href: string) => {
    if (phase !== "idle") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      navigate(href);
      return;
    }

    targetRef.current = href;
    setPhase("closing");
    closeTimerRef.current = setTimeout(() => {
      setPhase("closed");
      navigate(href);
    }, 700);
  };

  useEffect(() => {
    if (phase !== "closed" || pathname !== targetRef.current) return;

    openTimerRef.current = setTimeout(() => {
      setPhase("opening");
      openTimerRef.current = setTimeout(() => {
        setPhase("idle");
        targetRef.current = null;
      }, 820);
    }, 140);
  }, [pathname, phase]);

  useEffect(() => () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    if (openTimerRef.current) clearTimeout(openTimerRef.current);
  }, []);

  return (
    <MovieTransitionContext.Provider value={{ closeCurtainsAndNavigate }}>
      {children}
      {phase !== "idle" && (
        <div className={`theater-transition theater-transition--${phase}`} aria-hidden="true">
          <div className="theater-curtain theater-curtain--left" />
          <div className="theater-curtain theater-curtain--right" />
        </div>
      )}
    </MovieTransitionContext.Provider>
  );
}

export function useMovieTransition() {
  const context = useContext(MovieTransitionContext);
  if (!context) throw new Error("useMovieTransition must be used within MovieTransitionProvider");
  return context;
}
