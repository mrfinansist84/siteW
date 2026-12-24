export default function CardFrame({ children, seal = true }) {
  return (
    <>
      {children}
      {seal && <img loading="lazy" className="seal" src="/images/seal.png" alt="I&K" data-reveal="stamp" />}
    </>
  );
}
