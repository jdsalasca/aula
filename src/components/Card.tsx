import type { ReactNode } from "react";

interface Props {
  title?: ReactNode;
  kicker?: ReactNode;
  right?: ReactNode;
  /** Tono de la barra superior: "accent" | "teal" | "navy". */
  tone?: "" | "accent" | "teal" | "navy";
  className?: string;
  children: ReactNode;
}

/** Tarjeta de papel reutilizable con cabecera opcional. */
export default function Card({ title, kicker, right, tone = "", className = "", children }: Props) {
  const clases = ["card", tone ? `card--${tone}` : "", className].filter(Boolean).join(" ");
  return (
    <section className={clases}>
      {(title || kicker || right) && (
        <header className="card__head">
          <div>
            {kicker && <p className="card__kicker">{kicker}</p>}
            {title && <h3 className="card__title">{title}</h3>}
          </div>
          {right}
        </header>
      )}
      <div className="card__body">{children}</div>
    </section>
  );
}
