import { useId } from "react";
import styles from "./camera.module.css";

function Print() {
  const id = useId();
  return (
    <g>
      <defs>
        <clipPath id={`${id}-slot`}>
          <rect x="44" y="164" width="172" height="110" />
        </clipPath>
        <linearGradient id={`${id}-sky`} x2="0" y2="1">
          <stop stopColor="#2777df" />
          <stop offset=".65" stopColor="#9edcff" />
          <stop offset="1" stopColor="#ffdfaf" />
        </linearGradient>
        <linearGradient id={`${id}-shade`} x2="0" y2="1">
          <stop stopColor="#131824" stopOpacity=".58" />
          <stop offset="1" stopColor="#131824" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-slot)`}>
        <g className={styles.print}>
          <rect x="72" y="154" width="116" height="94" rx="3" fill="#fffefa" stroke="#b7bdc5" strokeWidth="1.7" />
          <svg x="79" y="170" width="102" height="62" viewBox="0 0 102 87" preserveAspectRatio="none" overflow="hidden">
            <rect width="102" height="87" fill="#4a4647" />
            <g className={styles.photo}>
              <rect width="102" height="87" fill={`url(#${id}-sky)`} />
              <ellipse cx="76" cy="24" rx="11" ry="15" fill="#ffe28a" />
              <path d="M0 58L30 14L58 58L66 41L88 65L102 46V87H0Z" fill="#4269a4" />
              <path d="M30 14L58 58L39 49L29 32Z" fill="#264577" />
              <path d="M15 36L30 14L45 38L34 30L29 36L25 30Z" fill="#fff" />
              <path d="M0 68Q22 44 53 54Q77 61 102 38V88H0" fill="#87c677" />
              <path d="M0 51Q24 53 46 62T102 55V87H0" fill="#318468" />
              <path d="M0 79Q20 63 45 68T102 61V89H0" fill="#145653" />
            </g>
          </svg>
          <path d="M73 154H187V184H73Z" fill={`url(#${id}-shade)`} />
        </g>
      </g>
    </g>
  );
}

export function Camera({ active }: { active: boolean }) {
  const id = useId();
  const shell = `url(#${id}-shell)`;
  const chrome = `url(#${id}-chrome)`;
  const glass = `url(#${id}-glass)`;
  const base = `url(#${id}-base)`;
  return (
    <svg viewBox="0 0 260 260" className={styles.camera} data-active={active || undefined} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-shell`} x1=".28" y1="0" x2=".56" y2="1">
          <stop stopColor="#fffefa" />
          <stop offset=".46" stopColor="#faf8ef" />
          <stop offset=".9" stopColor="#e2dfd6" />
          <stop offset="1" stopColor="#bbb9b2" />
        </linearGradient>
        <linearGradient id={`${id}-chrome`} x1=".14" y1=".14" x2=".92" y2=".9">
          <stop stopColor="#909ba9" />
          <stop offset=".13" stopColor="#fff" />
          <stop offset=".34" stopColor="#b1bdcb" />
          <stop offset=".52" stopColor="#f5faff" />
          <stop offset=".65" stopColor="#7e8c9b" />
          <stop offset=".9" stopColor="#e4edf6" />
          <stop offset="1" stopColor="#737e89" />
        </linearGradient>
        <linearGradient id={`${id}-base`} x2=".15" y2="1">
          <stop stopColor="#535964" />
          <stop offset=".25" stopColor="#363944" />
          <stop offset=".85" stopColor="#24252b" />
          <stop offset="1" stopColor="#111219" />
        </linearGradient>
        <radialGradient id={`${id}-glass`} cx=".34" cy=".18" r=".88">
          <stop stopColor="#87c8ff" />
          <stop offset=".32" stopColor="#294c80" />
          <stop offset=".7" stopColor="#0b152a" />
          <stop offset="1" stopColor="#597da4" />
        </radialGradient>
        <radialGradient id={`${id}-red`} cx=".33" cy=".2" r=".8">
          <stop stopColor="#ff9c79" />
          <stop offset=".45" stopColor="#ff4b2e" />
          <stop offset="1" stopColor="#cf2215" />
        </radialGradient>
      </defs>

      <rect x="20" y="138" width="220" height="50" rx="13" fill={base} stroke="#1b1f26" strokeWidth="2" />
      <rect x="34" y="20" width="192" height="111" rx="19" fill={shell} stroke="#acadb0" strokeWidth="2" />
      <path d="M38 101V40Q38 24 54 24H206Q222 24 222 40" fill="none" stroke="white" strokeWidth="4" />
      <path d="M34 111H226L240 141Q243 151 233 151H27Q17 151 20 141Z" fill={shell} stroke="#aaa9a5" strokeWidth="2" />
      <path d="M36 113H224M23 144H237" stroke="white" strokeWidth="3" />
      {["#f23836", "#ff8d18", "#ffcf22", "#31b76f", "#3085e6"].map((color, i) => (
        <rect key={color} x={105 + i * 10} y="80" width="10.2" height="70" fill={color} />
      ))}
      <path d="M105 113H155M105 144H155" stroke="white" strokeOpacity=".35" strokeWidth="3" />

      <rect x="46" y="35" width="36" height="24" rx="5" fill={chrome} stroke="#939596" />
      <rect x="49" y="38" width="30" height="18" rx="2" fill="#fff" />
      <path d="M51 47H78" stroke="#bec6cc" strokeWidth="14" strokeDasharray="2.5 2" />
      <rect x="46" y="35" width="36" height="24" rx="5" fill="white" className={styles.flash} />
      <rect x="178" y="34" width="36" height="30" rx="8" fill={base} />
      <rect x="183" y="39" width="26" height="20" rx="5" fill={glass} stroke="#141a22" strokeWidth="2" />
      <path d="M187 47Q187 43 192 43H196" fill="none" stroke="#e6faff" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="196" cy="88" r="12" fill={chrome} stroke="#a5a49f" />
      <circle cx="196" cy="88" r="9" fill={base} />
      <path d="M196 81V86" stroke="#fff" strokeWidth="2.5" />
      <circle cx="64" cy="87" r="18" fill={chrome} stroke="#a6a59e" />
      <circle cx="64" cy="87" r="15.5" fill="#6d3021" />
      <g className={styles.shutter}>
        <circle cx="64" cy="85" r="14" fill={`url(#${id}-red)`} />
        <path d="M54 83Q56 75 64 75" fill="none" stroke="#ffdfbd" strokeWidth="2" strokeLinecap="round" />
      </g>

      <g transform="translate(130 72)">
        <circle cy="5" r="46" fill="#151421" opacity=".2" />
        <circle r="46" fill={base} stroke="#161a22" strokeWidth="2" />
        <circle r="42" fill="none" stroke="#777c82" strokeWidth="4" strokeDasharray="1.2 2.1" />
        <circle r="37" fill={chrome} />
        <circle r="34" fill="#131721" />
        <circle r="30" fill={glass} stroke="#030913" strokeWidth="2" />
        <circle r="23" fill="#0d1525" stroke="#7187ad" />
        <circle r="18" fill={glass} />
        <circle r="11" fill="#060c19" className={styles.aperture} />
        <ellipse cx="-12" cy="-16" rx="10" ry="5" transform="rotate(-35 -12 -16)" fill="#eefaff" opacity=".8" />
        <circle cx="12" cy="10" r="4" fill="#acbeff" opacity=".52" />
      </g>

      <rect x="36" y="158" width="188" height="14" rx="7" fill="#08090d" stroke="#545762" strokeWidth="2" />
      <Print />
    </svg>
  );
}
