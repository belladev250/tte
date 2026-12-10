const links = [
  { href: "#who", label: "Who we are" },
  { href: "#journey", label: "The project" },
  { href: "#create", label: "What we create" },
  { href: "#approach", label: "Approach" },
  { href: "#support", label: "Support" },
];

export default function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <a className="mark" href="#top">
        <i aria-hidden="true" />
        Through Their Eyes
      </a>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
