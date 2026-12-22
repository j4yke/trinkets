import { useId } from "react";

import styles from "./paper.module.css";

function CombinationDial({ metal }: { metal: string }) {
  const id = useId();
  return (
    <g transform="translate(76 82) scale(1.08)" className={styles.hardware}>
      <defs>
        <linearGradient id={id} x1=".18" y1="0" x2=".68" y2="1">
          <stop stopColor="#4c5e73" />
          <stop offset=".42" stopColor="#263348" />
          <stop offset="1" stopColor="#111a2a" />
        </linearGradient>
        <radialGradient id={`${id}-error`}>
          <stop stopColor="#fc3247" stopOpacity=".6" />
          <stop offset=".55" stopColor="#ff3149" stopOpacity=".32" />
          <stop offset="1" stopColor="#ff2743" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cy="2" r="36" fill="#68798f" />
      <circle cy="1" r="35.5" fill={metal} />
      <circle r="35" fill={metal} stroke="white" strokeWidth=".7" />
      <circle r="31.5" fill={`url(#${id})`} stroke="#132035" />
      <path d="M-3.7 -41H3.7L0 -36Z" fill="#d54349" />
      <g className={styles.dial} strokeLinecap="round">
        {Array.from({ length: 40 }, (_, index) => (
          <path key={index} transform={`rotate(${index * 9})`} d={index % 5 ? "M0 -29v2.5" : "M0 -29v5.5"}
            stroke={index === 0 ? "#ff7977" : "#e6eeff"} strokeWidth={index % 5 ? 1 : 2} />
        ))}
        <path d="M-2 -30H2L0 -23Z" fill="#ff7977" />
      </g>
      <circle cy="2" r="21.5" fill="#66778c" />
      <circle cy="-1" r="21" fill={metal} stroke="white" strokeWidth=".7" />
      <circle cy="-1" r="16.5" fill={`url(#${id})`} stroke="#697b91" />
      <g className={styles.locked} stroke="#e1f2ff" strokeWidth="2" fill="none">
        <rect x="-6" y="-3" width="12" height="10" rx="2.5" />
        <path d="M-4 -3V-6a4 4 0 0 1 8 0V-3" />
      </g>
      <g className={styles.denied}>
        <circle cy="-1" r="29" fill={`url(#${id}-error)`} />
        <circle cy="-1" r="16" fill="none" stroke="#ff6571" strokeWidth="1.5" />
        <path d="M-5 -6L5 4M5 -6L-5 4" stroke="#ffb2ab" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Hinges({ chrome }: { chrome: string }) {
  return (
    <g className={styles.hardware}>
      {[42, 97].map(y => (
        <g key={y} transform={`translate(16 ${y})`}>
          <rect x="-5" width="11" height="24" rx="3" fill={chrome} stroke="#60718a" strokeWidth=".7" />
          <path d="M-5 6H6M-5 18H6" stroke="#45526a" strokeWidth="1.4" />
          <path d="M-5 7H6M-5 19H6" stroke="white" strokeOpacity=".7" />
        </g>
      ))}
    </g>
  );
}

export function Safe() {
  const id = useId();
  const metal = `url(#${id}-metal)`;
  const chrome = `url(#${id}-chrome)`;
  const enamel = `url(#${id}-enamel)`;
  return (
    <svg className={styles.safe} viewBox="0 11 152 140" aria-hidden>
      <defs>
        <linearGradient id={`${id}-enamel`} x1=".26" y1="0" x2=".6" y2="1">
          <stop stopColor="#ffffff" />
          <stop offset=".34" stopColor="#f2f4f7" />
          <stop offset=".78" stopColor="#dce0e6" />
          <stop offset="1" stopColor="#b7bec8" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1=".12" y1=".12" x2=".9" y2=".87">
          <stop stopColor="#ffffff" />
          <stop offset=".19" stopColor="#a3b3c6" />
          <stop offset=".36" stopColor="#eff6ff" />
          <stop offset=".46" stopColor="#a7b5c6" />
          <stop offset=".7" stopColor="#778aa3" />
          <stop offset=".9" stopColor="#f4fbff" />
          <stop offset="1" stopColor="#b0bccf" />
        </linearGradient>
        <linearGradient id={`${id}-chrome`}>
          <stop stopColor="#8192ab" />
          <stop offset=".18" stopColor="#f5fbff" />
          <stop offset=".32" stopColor="#fff" />
          <stop offset=".54" stopColor="#a3b1c2" />
          <stop offset=".8" stopColor="#536078" />
          <stop offset="1" stopColor="#c8d5e2" />
        </linearGradient>
        <linearGradient id={`${id}-recess`} x2=".2" y2="1">
          <stop stopColor="#1c283f" />
          <stop offset=".2" stopColor="#47586e" />
          <stop offset=".84" stopColor="#76869c" />
          <stop offset="1" stopColor="#fafcff" />
        </linearGradient>
        <linearGradient id={`${id}-rim`} x2=".1" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".14" stopColor="#c6ccd5" />
          <stop offset=".54" stopColor="#f7f8fa" />
          <stop offset=".86" stopColor="#bac2cd" />
          <stop offset="1" stopColor="#747d8b" />
        </linearGradient>
      </defs>
      <rect x="4" y="16" width="144" height="130" rx="21" fill={`url(#${id}-rim)`} />
      <rect x="6" y="17.5" width="140" height="125" rx="19" fill={enamel} stroke="#fff" />
      <rect x="15" y="27" width="122" height="108" rx="14" fill={`url(#${id}-recess)`} stroke="#fff" />
      <rect x="16.5" y="29" width="119" height="104" rx="12" fill="#142238" />
      <rect x="18" y="31" width="116" height="101" rx="10" fill="#89929f" />
      <rect x="18.5" y="31.5" width="115" height="98" rx="10" fill={enamel} stroke="#fff" strokeWidth="1.2" />
      <CombinationDial metal={metal} />
      <Hinges chrome={chrome} />
    </svg>
  );
}
