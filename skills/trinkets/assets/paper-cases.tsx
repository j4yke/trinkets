import { useId } from "react";

import bankCard from "./bank-card.webp";
import globe from "./globe.webp";
import coin from "./gold-coin.webp";
import pin from "./map-pin.webp";
import stamp from "./visa-stamp.webp";
import { assetUrl } from "./media";
import styles from "./paper.module.css";

const strips = {
  coin: { src: assetUrl(coin), frames: 36, width: 39, height: 39 },
  globe: { src: assetUrl(globe), frames: 18, width: 54, height: 54 },
  stamp: { src: assetUrl(stamp), frames: 16, width: 44, height: 76 },
};

function FrameStrip({ object }: { object: keyof typeof strips }) {
  const clip = useId();
  const { src, frames, width, height } = strips[object];
  return (
    <g className={object === "stamp" ? styles.stamp : styles.rotation} style={{ "--frames": frames } as React.CSSProperties}>
      <defs>
        <clipPath id={clip}>
          <rect width={width} height={height} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <image href={src} width={width * frames} height={height} />
      </g>
    </g>
  );
}

export function Equity() {
  return (
    <g strokeWidth=".85">
      <g transform="rotate(-8 35 39)">
        <rect x="13" y="11" width="46" height="58" rx="5" fill="#e6eaf1" />
        <rect x="11" y="9" width="47" height="58" rx="5" />
        <path d="M20 19H35" stroke="#43516a" strokeWidth="2.6" />
        <path d="M20 25H43M20 58H38" strokeWidth="1.6" />
        <path d="M20 50L29 40L36 44L48 32V52H20Z" fill="#e6effc" stroke="none" />
        <path d="M20 50L29 40L36 44L48 32M41 32H48V39" stroke="#466ca9" strokeWidth="1.9" fill="none" />
      </g>
      <g transform="translate(35 34)">
        <FrameStrip object="coin" />
      </g>
    </g>
  );
}

function PassportCover() {
  const cover = useId();
  const foil = useId();
  return (
    <g className={styles.cover}>
      <defs>
        <linearGradient id={cover} x2=".8" y2="1">
          <stop stopColor="#537cb5" />
          <stop offset=".52" stopColor="#305589" />
          <stop offset="1" stopColor="#1d3966" />
        </linearGradient>
        <linearGradient id={foil} x2=".5" y2="1">
          <stop stopColor="#fff5cb" />
          <stop offset=".6" stopColor="#ffde8f" />
          <stop offset="1" stopColor="#f2bf68" />
        </linearGradient>
      </defs>
      <rect y="-25" width="36" height="48" rx="3" fill={`url(#${cover})`} stroke="#2c4874" />
      <path d="M3.5-24.6V22.6" stroke="#172f5570" />
      <path d="M4.4-24.6V22.6" stroke="#ffffff30" />
      <text x="19.5" y="-14" fontSize="4.7" letterSpacing=".33" fill="#ffe3a0" stroke="none">PASSPORT</text>
      <g transform="translate(19.5 0)" fill="none" stroke={`url(#${foil})`} strokeWidth="1.1">
        <circle r="9.6" />
        <ellipse rx="4.4" ry="9.6" />
        <path d="M-9.6 0H9.6M-7.9-5.4Q0-2 7.9-5.4M-7.9 5.4Q0 2 7.9 5.4" />
      </g>
      <rect x="15.5" y="14.2" width="8" height="5.2" rx=".8" fill="#ffdd92" stroke="none" />
      <path d="M15.5 16.8H23.5" stroke="#294875" />
      <circle cx="19.5" cy="16.8" r="1.3" fill="#ffdd92" stroke="#294875" />
    </g>
  );
}

function VisaPages() {
  const page = useId();
  const paper = useId();
  return (
    <g className={styles.passport} strokeWidth=".75" textAnchor="middle" fontWeight="650">
      <defs>
        <linearGradient id={paper}>
          <stop stopColor="#bccbe1" />
          <stop offset=".18" stopColor="#ecf3fd" />
          <stop offset=".66" stopColor="#fff" />
          <stop offset="1" stopColor="#f1f6ff" />
        </linearGradient>
        <g id={page}>
          <path d="M0-22Q14-26 32-24Q36-24 36-20V22Q36 26 32 26H2Q0 26 0 24Z" fill="#36588b" stroke="#254575" />
          <path d="M0-22Q16-25 32-23Q35-23 35-19V20Q35 24 32 24H2Q0 24 0 22Z" fill="#d5dfee" stroke="#a8b8cf" />
          <path d="M0-22Q14-26 31-24Q34-24 34-20V20Q34 23 31 22Q15 20 0 24Z" fill={`url(#${paper})`} stroke="#acbdd5" />
          <path d="M6-16H20" stroke="#8ea9d0" strokeWidth="1.9" />
          <path d="M6 16H28" stroke="#a7bdd9" strokeWidth="1.7" strokeDasharray="2 2.9" />
        </g>
      </defs>
      <g className={styles.rightPage}>
        <use href={`#${page}`} />
        <g className={styles.imprint} transform="translate(17.5 0) rotate(6)" fill="none">
          <circle r="11.3" stroke="#e54d62" strokeWidth="1.6" />
          <text y="3.8" fontSize="10.7" fill="#cf334b" stroke="none">F-1</text>
        </g>
      </g>
      <g className={styles.leftPage}>
        <use href={`#${page}`} transform="scale(-1 1)" />
        <g transform="translate(-17.5 0) rotate(-2)">
          <rect x="-14" y="-8.8" width="28" height="17.6" rx="3" fill="none" stroke="#426cac" strokeWidth="1.4" />
          <text y="3.5" fontSize="9.8" fill="#315991" stroke="none">H-1B</text>
        </g>
      </g>
      <PassportCover />
    </g>
  );
}

export function Visa() {
  return (
    <>
      <VisaPages />
      <g transform="translate(36.48 -19.5)">
        <FrameStrip object="stamp" />
      </g>
    </>
  );
}

export function Abroad() {
  return (
    <>
      <g transform="rotate(15 46 31) translate(19 4)">
        <FrameStrip object="globe" />
      </g>
      <image className={styles.card} href={assetUrl(bankCard)} x="6" y="32" width="57" height="38" transform="rotate(-9 35 51)" />
    </>
  );
}

export function Move() {
  const fold = useId();
  return (
    <g strokeWidth=".8">
      <defs>
        <linearGradient id={fold}>
          <stop stopColor="#e2eaf5" />
          <stop offset="1" stopColor="#f4f6fa" />
        </linearGradient>
      </defs>
      <g transform="rotate(-6 40 47)">
        <path d="M9 28L29 21L50 28L70 22V63L50 69L29 62L9 68Z" />
        <path d="M29 21L50 28V69L29 62Z" fill={`url(#${fold})`} />
        <path d="M10 48L29 42L50 49L69 43M18 26V65M59 27V65M10 38L29 31L50 38L69 32" fill="none" />
        <path d="M10 30L17 27V34L10 37ZM60 47L69 44V56L60 59Z" stroke="none" fill="#bde5cf" />
        <path d="M39 26Q33 39 40 48T41 65" stroke="#accff2" strokeWidth="3.4" fill="none" />
        <path d="M18 54L29 50L41 54L51 48" fill="none" stroke="#42669e" strokeWidth="1.7" strokeDasharray="2 3" />
        <circle cx="18" cy="54" r="3" fill="var(--paper-accent)" stroke="white" />
        <circle className={styles.ripple} cx="51" cy="48" r="3" stroke="#5798f7" fill="none" />
        <circle cx="51" cy="48" r="2.4" fill="#5086cc" stroke="white" />
      </g>
      <g transform="rotate(15 51 47)">
        <image className={styles.pin} href={assetUrl(pin)} x="39" y="10.9" width="24" height="36.8" />
      </g>
    </g>
  );
}
