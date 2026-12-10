import type { CSSProperties } from "react";

const outputs = [
  { title: "Participant-created photographs and stories", text: "Images and words made by the participants themselves." },
  { title: "Respectful portraits and biographies", text: "Portraits made with consent, alongside lives told in their own voice." },
  { title: "Online and physical exhibitions", text: "On walls and on screens, so the work can travel." },
  { title: "A limited-edition photobook", text: "A printed collection of the images and stories, made to keep." },
  { title: "A documentary film", text: "The journey, from first conversation to final exhibition." },
  { title: "Public conversations and screenings", text: "Open moments to watch, listen, and talk together." },
];

export default function WhatWeCreate() {
  return (
    <section className="band create" id="create">
      <div className="wrap">
        <div className="head">
          <div>
            <p className="label">What we create</p>
            <h2>Six ways the stories <em>travel</em>.</h2>
          </div>
          <p>
            Everything the project makes begins with the participants — what they choose to show, and how
            they choose to be seen.
          </p>
        </div>
        {/* Each band is sticky, so they stack like the palette as you scroll. */}
        <ol className="stack">
          {outputs.map((o, i) => (
            <li key={o.title} className={`c${i}`} style={{ "--i": i } as CSSProperties}>
              <span className="k" aria-hidden="true" />
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
