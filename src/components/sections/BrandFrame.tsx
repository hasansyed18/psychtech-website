/*
 * PsycTech brand border: the corner patterns used on club posters and certificates.
 * Put <BrandFrame /> inside any element that has "relative isolate overflow-hidden".
 */
export function BrandFrame() {
  return (
    <div className="brand-frame" aria-hidden="true">
      {/* Shared gradients */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="bf-deep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#06302F" />
            <stop offset="1" stopColor="#0E7A5C" />
          </linearGradient>
          <linearGradient id="bf-bright" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#35C98A" />
            <stop offset="1" stopColor="#0A8C5E" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft waves along the bottom */}
      <svg className="bf-waves" viewBox="0 0 1440 220" preserveAspectRatio="none">
        <path fill="rgba(52, 201, 138, 0.12)" d="M0 70 C240 10 420 190 760 150 S1200 20 1440 90 V220 H0Z" />
        <path fill="rgba(52, 201, 138, 0.16)" d="M0 130 C260 80 500 230 820 185 S1220 100 1440 160 V220 H0Z" />
      </svg>

      <svg className="bf-corner bf-top-left" viewBox="0 0 220 220">
        <path fill="url(#bf-deep)" d="M0 0H178L62 96Q34 118 0 112Z" />
        <path fill="url(#bf-bright)" opacity="0.35" d="M0 122Q40 130 74 102L200 0H222L82 118Q46 150 0 142Z" />
        <path className="bf-line" d="M0 176L214 2" />
      </svg>

      <svg className="bf-corner bf-top-right" viewBox="0 0 220 220">
        <path fill="url(#bf-bright)" opacity="0.4" d="M52 0H220V150Q190 128 168 102Z" />
        <path fill="url(#bf-deep)" d="M112 0H220V96Q192 92 170 68Z" />
        <path className="bf-line" d="M8 0L220 200" />
      </svg>

      <svg className="bf-corner bf-bottom-left" viewBox="0 0 220 220">
        <path fill="url(#bf-bright)" opacity="0.3" d="M0 92Q70 112 104 160T190 220H0Z" />
        <path fill="url(#bf-deep)" d="M0 150Q44 158 68 190L92 220H0Z" />
      </svg>

      <svg className="bf-corner bf-bottom-right" viewBox="0 0 220 220">
        <path fill="url(#bf-bright)" opacity="0.35" d="M220 40Q184 52 150 92L22 220H220Z" />
        <path fill="url(#bf-deep)" d="M220 92L76 220H220Z" />
        <path className="bf-line" d="M4 220L220 28" />
      </svg>

      <div className="bf-pill bf-pill-left" />
      <div className="bf-pill bf-pill-right" />
      <div className="bf-pill bf-pill-right-small" />

      <div className="bf-dots bf-dots-top" />
      <div className="bf-dots bf-dots-bottom" />
      <div className="bf-dots bf-dots-right" />

      <div className="bf-tile bf-tile-top" />
      <div className="bf-tile bf-tile-bottom" />
    </div>
  );
}
