export default function LearningArt({ className = "" }) {
  return (
    <svg
      className={"learning-art " + className}
      viewBox="0 0 360 245"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="198" cy="119" r="100" fill="#ffffff" fillOpacity=".12" />
      <circle
        cx="198"
        cy="119"
        r="77"
        stroke="#ffffff"
        strokeOpacity=".25"
        strokeDasharray="4 7"
      />
      <path
        d="M45 216h260"
        stroke="#c5cceb"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="92" y="91" width="159" height="111" rx="10" fill="#a6b2e5" />
      <rect x="102" y="100" width="139" height="91" rx="4" fill="#f3f1ff" />
      <rect x="117" y="115" width="74" height="8" rx="4" fill="#a8b2d4" />
      <rect x="117" y="135" width="104" height="5" rx="2.5" fill="#d2d5e4" />
      <rect x="117" y="148" width="90" height="5" rx="2.5" fill="#d2d5e4" />
      <rect x="117" y="168" width="42" height="10" rx="5" fill="#b5d29e" />
      <path d="M75 202h194l12 12H63l12-12Z" fill="#d5dcf5" />
      <rect x="32" y="155" width="42" height="58" rx="5" fill="#f2bb79" />
      <path
        d="M36 162h33M36 169h33M36 200h33"
        stroke="#ba8153"
        strokeWidth="2"
      />
      <path d="M43 143h13v69H43z" fill="#c598d7" />
      <path d="M61 131h16v81H61z" fill="#c4d39e" />
      <path d="M285 214v-43" stroke="#bed4a7" strokeWidth="4" />
      <path
        d="M284 184c-29 0-28-24-28-24 25 0 29 24 29 24ZM286 171c0-29 25-28 25-28 0 25-25 28-25 28Z"
        fill="#bed4a7"
      />
      <path d="M270 194h31l-5 22h-21l-5-22Z" fill="#dcaa7e" />
      <rect
        x="205"
        y="34"
        width="103"
        height="56"
        rx="12"
        transform="rotate(8 205 34)"
        fill="#f4d195"
      />
      <text
        x="220"
        y="68"
        fill="#72572e"
        fontFamily="Segoe UI,sans-serif"
        fontSize="17"
        fontWeight="600"
        transform="rotate(8 220 68)"
      >
        you got this!
      </text>
      <path
        d="m74 66 4 10 11 1-9 7 3 11-9-6-9 6 3-11-9-7 11-1 4-10ZM306 113l3 8 9 1-7 5 2 9-7-5-7 5 2-9-7-5 9-1 3-8Z"
        fill="#cbdc9f"
      />
      <circle cx="114" cy="46" r="5" fill="#e8c2a9" />
      <circle cx="321" cy="196" r="3" fill="#e8c2a9" />
    </svg>
  );
}
