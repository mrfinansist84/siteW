const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  pathLength: 1,
};

function Frame({ children, className = "icon" }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export function IconGlasses() {
  return (
    <Frame>
      <path d="M6.5 7 10 15l3.5-8M10 15v7M7.5 22h5" {...stroke} />
      <path d="M18.5 7 22 15l3.5-8M22 15v7M19.5 22h5" {...stroke} />
    </Frame>
  );
}

export function IconRings() {
  return (
    <Frame>
      <circle cx="13" cy="17" r="6" {...stroke} />
      <circle cx="19.5" cy="15" r="6" {...stroke} />
    </Frame>
  );
}

export function IconCamera() {
  return (
    <Frame>
      <path d="M12 10.5 13.6 8h4.8L20 10.5" {...stroke} />
      <rect x="6" y="10.5" width="20" height="13" rx="2" {...stroke} />
      <circle cx="16" cy="17" r="3.4" {...stroke} />
    </Frame>
  );
}

export function IconPlate() {
  return (
    <Frame>
      <ellipse cx="15" cy="19" rx="8" ry="3.4" {...stroke} />
      <path d="M9.5 13.5c1.6 1.4 1.6 5 0 6.6M23 12.5v9" {...stroke} />
    </Frame>
  );
}

export function IconCake() {
  return (
    <Frame>
      <path d="M11 22.5h12v2.2H11zM11.6 18.2h10.8v4.3H11.6zM13 14.2h8v4H13z" {...stroke} />
      <path d="M17 14.2V11" {...stroke} />
      <circle cx="17" cy="9.6" r="1" fill="currentColor" stroke="none" />
    </Frame>
  );
}

export function IconSpark() {
  return (
    <Frame>
      <path d="M16 27V15" {...stroke} />
      <path d="M16 14.2 17.4 17h-2.8z" {...stroke} />
      <path d="M16 8v2.2M11.5 10.2 13 12M20.5 10.2 19 12M10.5 14.5h2.2M19.3 14.5h2.2M13 8.2 14.2 9.8M19 8.2 17.8 9.8" {...stroke} />
    </Frame>
  );
}

export function IconHome() {
  return (
    <Frame>
      <path d="M6 15.5 16 7l10 8.5" {...stroke} />
      <path d="M9 14.5V24h14v-9.5" {...stroke} />
      <path d="M14 24v-5h4v5" {...stroke} />
    </Frame>
  );
}

export function IconPhoto() {
  return (
    <Frame>
      <rect x="6" y="8" width="20" height="16" rx="1.5" {...stroke} />
      <path d="M6 20l5-4 4 3 3-2 8 6" {...stroke} />
      <circle cx="12" cy="13" r="1.4" fill="currentColor" stroke="none" />
    </Frame>
  );
}

export function IconGift() {
  return (
    <Frame>
      <rect x="6" y="14" width="20" height="11" rx="1" {...stroke} />
      <path d="M6 18.5h20M16 14v11" {...stroke} />
      <path d="M16 14c-2.2-4-6.5-3.2-6.2-.4.2 2 3 2.4 6.2.4 3.2 2 6 1.6 6.2-.4.3-2.8-4-3.6-6.2.4z" {...stroke} />
    </Frame>
  );
}

export function IconBottle(props) {
  return (
    <svg viewBox="0 0 48 120" className="bottle" aria-hidden="true" {...props}>
      <path
        d="M20 6h8v16c7 6 9 14 9 26v50c0 8-4 12-13 12s-13-4-13-12V48c0-12 2-20 9-26V6z"
        {...stroke}
      />
      <path d="M18 44h12M16 82h16" {...stroke} />
      <path d="M22 18c4 8 8 10 10 18" {...stroke} />
    </svg>
  );
}

export function IconBranch(props) {
  return (
    <svg viewBox="0 0 120 20" className="branch" aria-hidden="true" {...props}>
      <path d="M4 12c18-2 28-8 56-8s38 6 56 8" {...stroke} />
      <path d="M36 10c-1-5 3-7 6-6M58 6c1-4 5-5 7-3M82 10c3-5 8-4 9-1" {...stroke} />
    </svg>
  );
}

const icons = {
  glasses: IconGlasses,
  rings: IconRings,
  camera: IconCamera,
  plate: IconPlate,
  cake: IconCake,
  spark: IconSpark,
  home: IconHome,
  photo: IconPhoto,
  gift: IconGift,
};

export function ScheduleIcon({ name }) {
  const Icon = icons[name] || IconSpark;
  return <Icon />;
}
