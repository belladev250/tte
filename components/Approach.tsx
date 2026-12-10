const steps = [
  { title: "Listen", text: "Time spent getting to know people comes before any camera." },
  { title: "Build trust", text: "Relationships grounded in respect and dignity." },
  { title: "Let them choose", text: "How to take part, and how image and story are shared." },
];

export default function Approach() {
  return (
    <section className="band approach" id="approach">
      <div className="vf">
        <i /><i /><i /><i />
        <p className="label">Our approach</p>
        <h2>We connect before we <em>photograph</em>.</h2>
        <p>
          We listen, learn, and build trust first. Every participant has the right to choose how they take
          part and how their image and story are used.
        </p>
        <span className="rec">Consent, every step of the way</span>
      </div>
      <div className="steps">
        {steps.map((s) => (
          <div key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
