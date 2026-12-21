// Thumbnail ilustrasi sederhana per proyek. Ganti dengan <Image> screenshot asli kapan saja.
export default function Thumb({ id }) {
  const common = {
    className: "th",
    width: 140,
    height: 96,
    viewBox: "0 0 140 96",
    "aria-hidden": true,
  };

  switch (id) {
    case "isems-vision":
      return (
        <svg {...common}>
          <rect width="140" height="96" fill="#0A0A0A" />
          <rect x="14" y="14" width="76" height="68" fill="#2B2B2B" />
          <circle cx="52" cy="40" r="11" fill="#6B6B6B" />
          <circle cx="112" cy="36" r="16" fill="none" stroke="#1F35F5" strokeWidth="7" />
          <circle cx="112" cy="70" r="9" fill="none" stroke="#FFD400" strokeWidth="5" />
        </svg>
      );
    case "nova":
      // Gelembung chat: asisten AI internal.
      return (
        <svg {...common}>
          <rect width="140" height="96" fill="#1F35F5" />
          <rect x="16" y="14" width="70" height="26" fill="#FFFFFF" />
          <rect x="26" y="23" width="40" height="5" fill="#B5B5B5" />
          <rect x="26" y="31" width="26" height="4" fill="#E8E8E8" />
          <rect x="54" y="50" width="70" height="26" fill="#FFD400" />
          <rect x="64" y="59" width="44" height="5" fill="#0A0A0A" />
          <rect x="64" y="67" width="28" height="4" fill="#0A0A0A" opacity="0.4" />
        </svg>
      );
    case "eeg-sagt":
      // Gelombang EEG + graf.
      return (
        <svg {...common}>
          <rect width="140" height="96" fill="#E8ECF8" />
          <path
            d="M10 36 L26 36 L32 18 L40 54 L48 28 L56 42 L64 36 L130 36"
            fill="none"
            stroke="#0A0A0A"
            strokeWidth="3"
          />
          <path d="M30 74 L66 62 L104 78 M66 62 L88 86" fill="none" stroke="#1F35F5" strokeWidth="3" />
          <circle cx="30" cy="74" r="6" fill="#1F35F5" />
          <circle cx="66" cy="62" r="7" fill="#FFD400" />
          <circle cx="104" cy="78" r="6" fill="#1F35F5" />
          <circle cx="88" cy="86" r="4" fill="#0A0A0A" />
        </svg>
      );
    case "netra":
      return (
        <svg {...common}>
          <rect width="140" height="96" fill="#1F35F5" />
          <rect x="38" y="14" width="64" height="68" fill="#FFFFFF" />
          <rect x="50" y="26" width="40" height="5" fill="#B5B5B5" />
          <rect x="48" y="40" width="44" height="9" fill="#E8E8E8" />
          <rect x="48" y="54" width="44" height="9" fill="#E8E8E8" />
          <rect x="48" y="68" width="44" height="8" fill="#FFD400" />
        </svg>
      );
    case "flower-care":
      return (
        <svg {...common}>
          <rect width="140" height="96" fill="#DDEBD5" />
          <rect y="74" width="140" height="22" fill="#BBD6AE" />
          <path d="M70 74V44" stroke="#1E5A3A" strokeWidth="4" />
          <path d="M70 56C52 56 42 46 40 30C58 30 68 40 70 56Z" fill="#2E8B57" />
          <path d="M70 48C88 48 98 36 100 20C82 20 72 32 70 48Z" fill="#1E5A3A" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect width="140" height="96" fill="#E8E8E4" />
        </svg>
      );
  }
}
