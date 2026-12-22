import { useId } from "react";
import { Equity, Visa, Abroad, Move } from "./paper-cases";
import { Calendar, Conversation, SignedForm } from "./paper-work";
import { Safe } from "./safe";
import styles from "./paper.module.css";

const drawings = {
  ask: Conversation,
  plan: Calendar,
  sign: SignedForm,
  equity: Equity,
  visa: Visa,
  abroad: Abroad,
  state: Move,
};

const accents: Partial<Record<keyof typeof drawings, [string, string]>> = {
  ask: ["#62b5ff", "#2075ee"],
  plan: ["#ff9084", "#ee5168"],
  state: ["#505f76", "#1d2533"],
};

function PaperIcon({ id }: { id: keyof typeof drawings }) {
  const token = useId();
  const Art = drawings[id];
  const accent = accents[id];
  return (
    <svg aria-hidden viewBox="0 0 80 80" data-icon={id} className={styles.icon}
      strokeLinecap="round" strokeLinejoin="round" stroke="#c8cfd8" fill={`url(#${token}-paper)`}>
      <defs>
        {accent && (
          <linearGradient id={token} x2="0.8" y2="1">
            <stop stopColor={accent[0]} />
            <stop offset="1" stopColor={accent[1]} />
          </linearGradient>
        )}
        <linearGradient id={`${token}-paper`} x2=".5" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#f2f4f7" />
        </linearGradient>
      </defs>
      <g style={accent ? { "--paper-accent": `url(#${token})` } as React.CSSProperties : undefined}>
        <Art />
      </g>
    </svg>
  );
}

export type Illustration = keyof typeof drawings | "safe";

export function SpotIllustration({ id, active = false }: { id: Illustration; active?: boolean }) {
  return (
    <span className={active ? styles.playing : styles.idle} aria-hidden="true">
      {id === "safe" ? <Safe /> : <PaperIcon id={id} />}
    </span>
  );
}
