"use client";

import { useRef } from "react";
import { useScrollProgress } from "./useScrollProgress";

const statement =
  "Through Their Eyes is a participatory photography and storytelling project, honoured by a team of Rwandan artists and creatives. We work with children, elderly people, and people with disabilities — creating a safe space for them to express their experiences and perspectives through images and stories.";

const skills = [
  "Photography",
  "Filmmaking",
  "Community engagement",
  "Logistics",
  "Documentation",
  "Curation",
  "International collaboration",
];

export default function WhoWeAre() {
  const ref = useRef<HTMLParagraphElement>(null);
  const p = useScrollProgress(ref, 0.85, 0.05);
  const words = statement.split(" ");
  const lit = Math.round(p * words.length * 1.15);

  return (
    <section className="band" id="who">
      <div className="wrap who">
        <div className="side">
          <p className="label">Who we are</p>
          <p>Rwandan artists and creatives, working side by side with the people whose stories these are.</p>
        </div>
        <div>
          <p className="reveal" ref={ref}>
            {words.map((w, i) => (
              <span key={i} className={i < lit ? "on" : undefined}>
                {w}{i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>
          <ul className="skills" aria-label="Our team's experience">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
