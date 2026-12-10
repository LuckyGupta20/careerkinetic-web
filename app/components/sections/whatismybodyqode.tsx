const pills = [
  "Gut Health",
  "Hormonal Balance",
  "Skin & Hair",
  "Energy & Mood",
  "Muscle & Fat",
];

const cards = [
  "Saliva-based DNA kit",
  "Easy-to-understand results",
  "AI-powered insights",
];

export default function WhatIsMyBodyQode() {
  return (
    <section
      id="what-is-mbq"
      className="section bg-white"
      aria-labelledby="what-is-mbq-heading"
    >
      <div className="container flex flex-col items-center">
        <h2
          id="what-is-mbq-heading"
          className="text-center font-display text-[36px] font-bold leading-[44px] text-ink"
        >
          What is <span className="text-purple">MyBodyQode</span>?
        </h2>

        {/* Topic pills */}
        <ul className="wmbq-pills">
          {pills.map((pill) => (
            <li key={pill}>{pill}</li>
          ))}
        </ul>

        {/* Feature cards */}
        <div className="wmbq-cards">
          {cards.map((card) => (
            <div key={card} className="wmbq-card">
              <h3>{card}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
