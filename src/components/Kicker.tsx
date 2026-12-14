import { cn } from "../lib/utils";

type KickerProps = {
  index?: string;
  children: string;
  light?: boolean;
  className?: string;
};

export function Kicker({ index, children, light = false, className }: KickerProps) {
  return (
    <p className={cn("kicker", light && "kicker-light", className)}>
      {index ? <span className="kicker-index">{index}</span> : null}
      <span className="kicker-line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
