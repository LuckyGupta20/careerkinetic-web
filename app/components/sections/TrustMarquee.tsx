const items = [
  { label: "PHENOTYPE + GENOTYPE", text: "Self-reported + lab-tested layers" },
  { label: "PRIVACY-FIRST", text: "Consent-based, you control" },
  { label: "CLARITY", text: "No overclaiming, clear limits" },
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.label} className="marquee-item">
          <strong>{item.label}</strong>
          <span>{item.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TrustMarquee() {
  return (
    <div className="marquee" role="region" aria-label="Our principles">
      <div className="marquee-track">
        <Group />
        <Group hidden /> {/* duplicate for the seamless loop; hidden from screen readers */}
      </div>
    </div>
  );
}