export default function CardFrame({ children, seal = true }) {
  return (
    <>
      {children}
      {seal && <img className="seal" src="/images/seal.png" alt="I&K" data-reveal="stamp" />}
    </>
  );
}
