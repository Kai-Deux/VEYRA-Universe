
import MemoryHeading from "../MemoryHeading.jsx";

function SecurityHero({ sequence, title }) {
  return (
    <section className="security-hero">
      <div className="security-hero-content">
        <div className="security-hero-emblem">
       <svg
       aria-hidden="true"
  className="security-hero-crest"
  width="84"
  height="84"
  viewBox="0 0 100 100"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  {/* Outer warrior shield */}
  <path
    d="
      M50 5
      L84 18
      L81 53
      Q78 77 50 95
      Q22 77 19 53
      L16 18
      Z
    "
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinejoin="round"
  />

  {/* Embossed inner shield */}
  <path
    d="
      M50 14
      L75 24
      L72 52
      Q69 71 50 85
      Q31 71 28 52
      L25 24
      Z
    "
    stroke="currentColor"
    strokeWidth="1.5"
    opacity="0.7"
  />

  {/* Inner shield highlight */}
  <path
    d="M50 18 L69 26 L67 49"
    stroke="currentColor"
    strokeWidth="1"
    opacity="0.35"
    strokeLinecap="round"
  />

  {/* Helmet crown */}
  <path
    d="M36 39 L36 32 L50 24 L64 32 L64 39"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinejoin="round"
  />

  {/* Lock shackle */}
  <path
    d="M42 52 V47 C42 36 58 36 58 47 V52"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
  />

  {/* Lock body */}
  <rect
    x="37"
    y="51"
    width="26"
    height="20"
    rx="3"
    stroke="currentColor"
    strokeWidth="2.5"
  />

  {/* Lock keyhole */}
  <circle cx="50" cy="59" r="2.5" fill="currentColor" />

  <path
    d="M50 62 V66"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
  />
</svg>
        </div>

       <span className="security-hero-eyebrow">
  VEYRA SECURITY DIVISION
</span>

        <MemoryHeading sequence={sequence} title={title} />
        <p>
          Engineering secure systems through cybersecurity, cloud and practical
          security operations.
        </p>

        <div className="security-hero-divider">
          <span />
          <span className="security-hero-diamond">◆</span>
          <span />
        </div>
      </div>
    </section>
  );
}

export default SecurityHero;
