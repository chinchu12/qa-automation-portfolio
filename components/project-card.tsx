import Link from 'next/link';
import {ArrowUpRight,BookOpen,Github} from 'lucide-react';
import type {Project} from '@/data/portfolio';
import ProjectDiagram from './project-diagram';
import {Reveal} from './reveal';
export default function ProjectCard({project,index}:{project:Project;index:number}){
 return <Reveal className="project-card" delay={index*.1}><div className="project-topline"><span className="mono project-number">/ PROJECT {project.number}</span><span className="project-top-category">{project.label}</span></div><ProjectDiagram project={project}/><div className="project-main"><div><h3>{project.title}</h3><p className="project-intro">{project.intro}</p><p className="project-lesson">{project.insight}</p></div><div className="project-actions"><Link href={`/projects/${project.slug}`} className="project-detail">Explore case study <BookOpen size={17}/></Link><a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-link" aria-label={`${project.title} source code on GitHub (opens in new tab)`}>Source code <Github size={16}/><ArrowUpRight size={14}/></a></div></div><div className="tag-row">{project.tags.map(t=><span key={t} className="tag">{t}</span>)}</div></Reveal>
}
