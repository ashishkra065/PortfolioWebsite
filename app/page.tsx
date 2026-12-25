import Image from "next/image";
import { certifications, skills, timeline } from "../components/content";
import { Header, Heading, Footer, Socials, Icon, Tags } from "../components/ui";
import { Work } from "../components/work";
import { Contact } from "../components/contact";
import { Enhancements } from "../components/enhancements";

function Hero() {
  return (
    <section className="hero grid items-center" aria-labelledby="name">
      <div className="hero-copy">
        <div className="status inline-flex items-center"><span/>DevOps Intern at Paytm</div>
        <h1 id="name">Ashish Kumar<span>.</span></h1>
        <p className="proposition">I build secure, reliable payment infrastructure on AWS.</p>
        <div className="location flex flex-wrap items-center">
          <span className="inline-flex items-center gap-2"><Icon name="pin" size={17}/>Noida, India</span>
          <span>DevOps · Cloud · Cybersecurity</span>
        </div>
        <div className="actions flex flex-wrap items-center">
          <a className="button primary" href="#work">View Selected Work <Icon name="down"/></a>
          <a className="button secondary" href="#contact">Get in Touch</a>
          <Socials/>
        </div>
      </div>
      <div className="sculpture" aria-hidden="true">
        <div className="coordinates"><i/><i/><i/><i/></div>
        <Image src="/knot.webp" width={1000} height={1000} alt="" unoptimized fetchPriority="high" loading="eager"/>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <Heading id="experience-title">Experience &amp; Education</Heading>
      <ol className="timeline">
        {timeline.map(entry => (
          <li className="grid" key={entry.organization} data-reveal="">
            <div className="period"><span>{entry.dates}</span><p>{entry.location}</p></div>
            <div>
              <h3>{entry.organization}</h3>
              <p className="role">{entry.role}</p>
              <ul>{entry.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <Heading id="about-title">About Me</Heading>
      <p className="intro">I work on payment infrastructure at Paytm, from Kubernetes deployments to firmware updates for in-store devices. I started in manufacturing cybersecurity and secure web development. I’m applying for a master’s in computer science to study distributed systems and secure software delivery.</p>
      <h3>Skills &amp; Tech Stack</h3>
      <div className="skills grid md:grid-cols-2">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} data-reveal=""><h4>{category}</h4><Tags items={items}/></div>
        ))}
      </div>
      <h3>Certifications</h3>
      <ul className="certifications grid md:grid-cols-2 gap-4">
        {certifications.map(title => <li key={title} className="flex gap-3"><Icon name="check"/>{title}</li>)}
      </ul>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <Header/>
      <main id="main" className="wrap">
        <Hero/>
        <Work/>
        <Experience/>
        <About/>
        <Contact/>
      </main>
      <Footer/>
      <Enhancements/>
    </div>
  );
}
