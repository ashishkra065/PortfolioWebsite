import { email, linkedin, navigation, resume } from "./content";

const paths = {
  down: "M12 4v16m-7-7 7 7 7-7",
  up: "M12 20V4m-7 7 7-7 7 7",
  arrow: "M5 12h14m-7-7 7 7-7 7",
  external: "M5 19 19 5M6 5h13v13",
  close: "M5 5l14 14M19 5 5 19",
  menu: "M3 7h18M3 17h18",
  copy: "M10 9h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h.5",
  mail: "M4 4.5h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM2.5 6l8.3 6a2 2 0 0 0 2.4 0l8.3-6",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.5 1.5m12.6 12.6 1.5 1.5m0-15.6-1.5 1.5M5.7 18.3l-1.5 1.5",
  moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
  linkedin: "M5 9v11M5 4h.01M10 20V9h4v1.8C15 8 21 7.5 21 14v6h-4v-6a1.5 1.5 0 0 0-3 0v6ZM3.2 9h3.6v11H3.2zM7 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  check: "m4 12 5 5L20 6",
};

export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" className={`icon icon-${name}`} width={size} height={size}
      viewBox="0 0 24 24" fill={name === "linkedin" ? "currentColor" : "none"}
      stroke="currentColor" strokeWidth={name === "linkedin" ? 0.8 : 1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export function Header() {
  return (
    <header>
      <div className="wrap navbar flex items-center">
        <a href="#top" className="brand inline-flex items-center">
          <svg aria-hidden="true" width="38" height="30" viewBox="0 0 42 30" fill="currentColor">
            <path d="M0 28 13 2h6L6 28zm10 0L23 2h6l-6 12L34 2h7L28 15l6 13h-7l-6-12-5 12z"/>
          </svg>
          Ashish Kumar
        </a>
        <nav id="navigation" aria-label="Main">
          {navigation.map(label => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}
        </nav>
        <button className="icon-btn theme" type="button" aria-label="Toggle light theme" aria-pressed="false">
          <Icon name="sun" size={19}/><Icon name="moon" size={19}/>
        </button>
        <a href={resume} className="button resume" target="_blank" rel="noopener">Resume <Icon name="external" size={16}/></a>
        <button className="icon-btn hamburger" type="button" aria-label="Navigation menu" aria-expanded="false" aria-controls="navigation">
          <Icon name="menu" size={22}/><Icon name="close" size={22}/>
        </button>
      </div>
    </header>
  );
}

export function Socials() {
  return (
    <div className="socials flex items-center">
      <a className="icon-btn" aria-label="LinkedIn profile" href={linkedin} target="_blank" rel="noopener"><Icon name="linkedin" size={22}/></a>
      <a className="icon-btn" aria-label="Email Ashish" href={`mailto:${email}`}><Icon name="mail" size={21}/></a>
    </div>
  );
}

export function Tags({ items }: { items: string[] }) {
  return <ul className="tags flex flex-wrap">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function Heading({ children, id }: { children: string; id: string }) {
  return <h2 id={id} className="flex items-center"><span aria-hidden="true">//</span>{children}</h2>;
}

export function Footer() {
  return (
    <footer className="wrap flex flex-wrap items-center justify-between">
      <small>© {new Date().getFullYear()} Ashish Kumar</small>
      <nav aria-label="Footer" className="flex flex-wrap">
        {navigation.map(label => <a key={label} href={`#${label.toLowerCase()}`}>{label}</a>)}
      </nav>
      <a className="inline-flex items-center gap-2" href="#top">Back to top <Icon name="up" size={16}/></a>
    </footer>
  );
}
