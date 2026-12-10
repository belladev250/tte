"use client";

import { useRef } from "react";
import { useScrollProgress } from "./useScrollProgress";

const activities = [
  { title: "Workshops", text: "Learning to see, frame and tell." },
  { title: "Conversations", text: "Listening before anything is made." },
  { title: "Photography", text: "Participants behind the camera." },
];

export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const p = useScrollProgress(ref, 1, 0.2);
  const filled = Math.round(p * 10 * 1.4);

  return (
    <section className="band journey" id="journey">
      <div className="wrap">
        <div className="cols">
          <div>
            <p className="label">About the project</p>
            <h2>A ten-month <em>creative journey</em> based in Rwanda.</h2>
          </div>
          <div>
            <p>
              Through workshops, conversations, and photography activities, participants explore how they
              see themselves, their communities, and the world around them.
            </p>
            <p>
              The project is built on trust, respect, and dignity. We believe participants should have the
              opportunity to tell their own stories rather than being represented only by others.
            </p>
          </div>
        </div>

        <div className="strip" ref={ref} aria-label="Ten months, shown as ten frames of film">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className={i < filled ? "on" : undefined}>{i + 1}</div>
          ))}
        </div>
        <div className="scale"><span>Month one</span><span>Month ten</span></div>

        <div className="acts">
          {activities.map((a) => (
            <div key={a.title}>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
