import binding from "./binding.webp";
import pen from "./fountain-pen.webp";
import { assetUrl } from "./media";
import styles from "./paper.module.css";

export function Conversation() {
  return (
    <g strokeWidth=".8">
      <path d="M23 13H41C50 13 56 19 56 28S50 43 41 43H23Q19 43 16 41.6Q12 45 6 45Q10.5 42 10.5 37Q7.5 33 7.5 28C7.5 19 14 13 23 13Z" />
      <path d="M20 25H44M20 31H35" fill="none" stroke="#7d8899" strokeWidth="1.9" />
      <g className={styles.reply}>
        <path d="M43 35H58C67 35 73 41 73 50Q73 55.5 69.5 59.5Q69.5 64 74 67Q68 67 64 63.7Q61 65 58 65H43C34 65 28 59 28 50S34 35 43 35Z"
          fill="var(--paper-accent)" stroke="none" />
        {[41, 50, 59].map(x => <circle key={x} cx={x} cy="50" r="2.1" fill="white" stroke="none" />)}
      </g>
    </g>
  );
}

export function Calendar() {
  return (
    <g color="oklch(71.2% 0.194 13.428)" strokeWidth=".8">
      <rect x="11" y="10" width="58" height="57" rx="9" />
      <path d="M11 26V19Q11 10 20 10H60Q69 10 69 19V26Z" fill="var(--paper-accent)" stroke="none" />
      {[23, 40, 57].map(x => (
        <g key={x}>
          <circle cx={x} cy="17" r="2.6" fill="#a93950" stroke="none" />
          <image href={assetUrl(binding)} x={x - 2} y="5" width="4" height="13" />
        </g>
      ))}
      {Array.from({length: 15}, (_,i) => (
        <rect key={i} x={18.5 + i%5 * 9.5} y={34 + Math.floor(i/5) * 10} width="5" height="5" rx="1.3"
          fill={i === 8 ? "currentColor" : "#a7afbc"} stroke="none" />
      ))}
      <path className={styles.date} d="M56 42C54 35 39 41 41 49C43 57 59 54 58 45Q58 40 53 40"
        stroke="currentColor" strokeWidth="1.45" fill="none" pathLength="1" />
    </g>
  );
}

const signature = "M21 56C26 55 38 43 31 47S21 63 34 53Q39 50 37 54T42 52Q42 55 47 53";

export function SignedForm() {
  return (
    <g transform="rotate(-8 40 40)">
      <rect x="13" y="8" width="47" height="61" rx="5" strokeWidth=".8" />
      <path d="M22 19H36" stroke="#455269" strokeWidth="2.5" />
      <path d="M22 28H50M22 34H44M22 40H49M22 60H46" strokeWidth="1.45" />
      <path className={styles.signature} pathLength="1" d={signature}
        stroke="#3567ae" strokeWidth="1.15" fill="none" />
      <g className={styles.pen} style={{ offsetPath: `path("${signature}")` }}>
        <image href={assetUrl(pen)} x="-5" y="-56" width="10" height="56" transform="rotate(36)" />
      </g>
    </g>
  );
}
