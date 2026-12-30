interface ExternalLinkProps {
  href: string;
  children: string;
  className?: string;
}

/** Abre outro site em nova aba. Para virar botão, passe as classes do botão. */
export function ExternalLink({ href, children, className = 'link' }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
