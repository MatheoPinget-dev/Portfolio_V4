interface RollingTextProps {
  text: string;
  className?: string;
}

export function RollingText({ text, className = '' }: RollingTextProps) {
  const chars = Array.from(text);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex overflow-hidden leading-[1.2]">
        {chars.map((char, index) => {
          const display = char === ' ' ? '\u00A0' : char;
          const delay = `${Math.min(index * 18, 220)}ms`;
          return (
            <span
              key={`${index}-${char}`}
              className="relative inline-block overflow-hidden h-[1.2em]"
            >
              <span className="rolling-char" style={{ transitionDelay: delay }}>
                {display}
              </span>
              <span
                className="rolling-char absolute left-0 top-full"
                style={{ transitionDelay: delay }}
              >
                {display}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
