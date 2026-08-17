import { type MouseEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { posters } from "../data/portfolio";
import { useMovieTransition } from "./MovieTransitionProvider";

export function PosterGallery() {
  const { closeCurtainsAndNavigate } = useMovieTransition();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const selectPoster = (event: MouseEvent<HTMLAnchorElement>, id: string, href: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || selectedId) return;

    event.preventDefault();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      closeCurtainsAndNavigate(href);
      return;
    }

    setSelectedId(id);
    timerRef.current = setTimeout(() => closeCurtainsAndNavigate(href), 680);
  };

  return (
    <nav className={`poster-gallery${selectedId ? " is-transitioning" : ""}`} aria-label="Portfolio sections">
        {posters.map((poster) => (
          <Link
            className="poster-card"
            to={poster.href}
            key={poster.id}
            aria-label={`Open ${poster.title}`}
            onClick={(event) => selectPoster(event, poster.id, poster.href)}
          >
            <span className="poster-card__art">
              <img
                src={poster.image}
                alt={poster.alt}
                className="fill-image"
                fetchPriority="high"
              />
              <span className="poster-card__wash" aria-hidden="true" />
            </span>
          </Link>
        ))}
    </nav>
  );
}
