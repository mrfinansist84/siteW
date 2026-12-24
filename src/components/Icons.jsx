function Svg({ className, children, viewBox = "0 0 32 32" }) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  );
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export function IconClock() {
  return (
    <Svg className="icon icon-clock">
      <circle cx="16" cy="16" r="11" {...stroke} />
      <path d="M16 9.2V16l4.2 2.4" {...stroke} />
    </Svg>
  );
}

export function IconHeart() {
  return (
    <Svg className="icon icon-heart">
      <path
        d="M16 26.2 13.7 24.1C8.2 19.2 5 16.3 5 12.4 5 9.2 7.5 6.8 10.6 6.8c1.8 0 3.5.8 4.6 2.2 1.1-1.4 2.8-2.2 4.6-2.2 3.1 0 5.6 2.4 5.6 5.6 0 3.9-3.2 6.8-8.7 11.7L16 26.2z"
        {...stroke}
      />
    </Svg>
  );
}

export function IconHeartLine() {
  return (
    <svg className="icon icon-heart" viewBox="0 0 64 58" aria-hidden="true">
      <path
        d="M32 53.2C20.2 44.6 6.4 35.4 6.4 22.1 6.4 13.4 12.8 7.4 20.8 7.4c5.1 0 8.8 2.8 11.2 7.3 2.4-4.5 6.1-7.3 11.2-7.3 8 0 14.4 6 14.4 14.7 0 13.3-13.8 22.5-25.6 31.1z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconMap() {
  return (
    <Svg className="icon icon-map">
      <path d="M6 9.5 12.5 7l7 2.5L26 7v15.5L19.5 25l-7-2.5L6 25Z" {...stroke} />
      <path d="M12.5 7v15.5M19.5 9.5V25" {...stroke} />
    </Svg>
  );
}

export function IconLeaf() {
  return (
    <Svg className="icon icon-leaf">
      <path d="M6 24C14 22 26 16 27 6 16 8 8 16 6 24z" {...stroke} />
      <path d="M11 19c3-1 7-4 10-8" {...stroke} />
    </Svg>
  );
}

export function IconGiftLine() {
  return (
    <svg className="gift gift-line" viewBox="0 0 120 112" aria-hidden="true" data-reveal="pop">
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="8" y="36" width="104" height="22" rx="5" />
        <path d="M15 58v42a6 6 0 0 0 6 6h78a6 6 0 0 0 6-6V58" />
        <path d="M50 36v70M70 36v70" />
        <path d="M60 36C50 20 24 8 22 20c-2 11 24 16 38 16z" />
        <path d="M60 36C70 20 96 8 98 20c2 11-24 16-38 16z" />
      </g>
    </svg>
  );
}

export function Seal() {
  return (
    <img loading="lazy" className="seal" src="/images/wax-seal.png" alt="" data-reveal="stamp" />
  );
}

export function HeartRule() {
  return (
    <div className="heart-rule" aria-hidden="true">
      <span />
      <IconHeart />
      <span />
    </div>
  );
}

export function AssetIcon({ file }) {
  return <img className="asset-icon" src={`/icons/${file}.svg`} alt="" />;
}
