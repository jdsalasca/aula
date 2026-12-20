export default function Card({ title, kicker, right, tone = "", className = "", children }) {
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
