export default function CardFrame({ id, children, seal = true }) {
  return (
    <article className="card" id={id}>
      <div className="card-body">{children}</div>
      {seal && <img className="seal" src="/images/seal.png" alt="I&K" />}
    </article>
  );
}
