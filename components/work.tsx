import Image from "next/image";
import { projects, type Project } from "./content";
import { Heading, Icon, Tags } from "./ui";

function CaseStudy({ project }: { project: Project }) {
  const { id, context, title, problem, approach, challenge, result, tags } = project;
  return (
    <dialog id={id} aria-labelledby={`${id}-title`}>
      <div className="dialog-body">
        <div className="flex items-center justify-between">
          <span className="eyebrow">{context} / Case study</span>
          <form method="dialog"><button className="icon-btn" aria-label="Close case study" autoFocus><Icon name="close" size={22}/></button></form>
        </div>
        <h3 id={`${id}-title`}>{title}</h3>
        <Tags items={tags}/>
        {[
          ["Problem", problem], ["Approach & architecture", approach],
          ["Key challenges", challenge], ["Results & metrics", result]
        ].map(([label, text]) => <div className="study-section" key={label}><h4>{label}</h4><p>{text}</p></div>)}
      </div>
    </dialog>
  );
}

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <Heading id="work-title">Selected Work</Heading>
      <div className="projects grid md:grid-cols-2 gap-6">
        {projects.map(project => (
          <article key={project.id} className="project flex flex-col" data-reveal="">
            <div className={`cover cover-${project.id}`}>
              <Image src={`/${project.id}.svg`} alt="" width={600} height={240} unoptimized/>
              <span className="badge">{project.highlight}</span>
            </div>
            <div className="project-body flex flex-col grow">
              <span className="eyebrow">{project.context}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <Tags items={project.tags}/>
              <button type="button" className="study-link inline-flex items-center gap-2"
                aria-haspopup="dialog" aria-controls={project.id} aria-label={`View case study for ${project.title}`}>
                View Case Study <Icon name="arrow" size={17}/>
              </button>
            </div>
            <CaseStudy project={project}/>
          </article>
        ))}
      </div>
    </section>
  );
}
