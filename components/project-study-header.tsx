import cases from "../app/engineering-summary.json";
import { plasmaEngineeringOutcomes } from "./plasma-project-header";
type Case={context:string;partner?:string;application:string;sectors:string;role:string;points:string[][];tools:string[][];contribution?:string[];skills?:string[]};
const entries=cases as Record<string,Case>;
export function ProjectStudyHeader({slug,title,introduction,discipline}:{slug:string;title:string;introduction:string;discipline:string}) {
 const c=entries[slug];if(!c)return null;
 const skills=c.skills??[...new Set(c.tools.map(r=>r[1]))];
 return <section className="case-hero section-shell project-study-header"><div className="project-header-copy"><p className="eyebrow">{discipline}</p><h1>{title}</h1><p className="project-introduction">{introduction}</p><div className="project-ownership"><p className="eyebrow">My contribution</p><ul>{(c.contribution??[]).map(t=><li key={t}>{t}</li>)}</ul></div></div><aside className="project-study-facts" aria-label="Project context responsibilities tools and skills"><table><tbody><tr><th scope="row">Industrial partner or project context</th><td><strong>{c.partner??c.context}</strong>{c.partner&&<p>{c.context}</p>}{slug==="microwave-plasma-quenching"&&<p>Research at Chalmers University of Technology, with experimental collaboration at Maastricht University.</p>}</td></tr><tr><th scope="row">Industrial application</th><td>{c.application}</td></tr><tr><th scope="row">My responsibility</th><td>{c.role}</td></tr><tr><th scope="row">Tools and methods</th><td><ul>{c.tools.map(r=><li key={r[0]}>{r[0]}</li>)}</ul></td></tr><tr><th scope="row">Demonstrated skills</th><td>{skills.join('; ')}.</td></tr></tbody></table></aside></section>;
}
export function StudyOutcomeBullets({slug}:{slug:string}) {
 const c=entries[slug];if(!c)return null;
 const rows=slug==="microwave-plasma-quenching"?plasmaEngineeringOutcomes:c.points;
 return <ul className="study-outcome-bullets">{rows.map(([heading,text])=><li key={heading}><strong>{heading}</strong><p>{text}</p></li>)}</ul>;
}
