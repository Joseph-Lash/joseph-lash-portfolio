import { type MouseEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useMovieTransition } from "./MovieTransitionProvider";

type CurtainLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

export function CurtainLink({ href, children, className, ariaLabel }: CurtainLinkProps) {
  const { closeCurtainsAndNavigate } = useMovieTransition();

  const navigate = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    closeCurtainsAndNavigate(href);
  };

  return (
    <Link to={href} className={className} aria-label={ariaLabel} onClick={navigate}>
      {children}
    </Link>
  );
}
