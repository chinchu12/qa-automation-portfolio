import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ArrowLeft,ArrowUpRight,CheckCircle2,ExternalLink,Github,Lightbulb,ShieldCheck} from 'lucide-react';
import {projects,profile} from '@/data/portfolio';
import Navbar from '@/components/navbar';
import ProjectDiagram from '@/components/project-diagram';
import Footer from '@/components/footer';
import {Reveal} from '@/components/reveal';

type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projects.find(v=>v.slug===slug);if(!p)return {title:'Project not found'};return {title:p.title,description:p.intro,openGraph:{title:`${p.title} · Reshma CR`,description:p.intro},alternates:{canonical:`/projects/${p.slug}`}}}
export default async function ProjectDetail({params}:Props){
 const {slug}=await params;
 const project=projects.find(p=>p.slug===slug);
 if(!project)notFound();
 const other=projects.find(p=>p.slug!==slug)!;
 return <><a className="skip-link" href="#main-content">Skip to main content</a><Navbar/><main id="main-content" className="case-study"><div className="case-back wrap"><Link href="/#projects"><ArrowLeft size={17}/> Back to selected work</Link><span className="mono">CASE STUDY / {project.number}</span></div>
  <section className="case-hero wrap"><Reveal><div className="section-kicker"><span>01</span><i/>PERSONAL ENGINEERING PROJECT</div><p className="case-label">{project.label}</p><h1>{project.title}</h1><p className="case-intro">{project.intro}</p><div className="case-actions"><a className="btn btn-primary" href={project.repo} target="_blank" rel="noopener noreferrer"><Github size={18}/> Explore code <ArrowUpRight size={17}/></a><Link href="/#contact" className="btn btn-ghost">Discuss the approach <ArrowUpRight size={17}/></Link></div></Reveal><Reveal className="case-hero-diagram" delay={.12}><ProjectDiagram project={project} large/></Reveal></section>
  <section className="section case-content"><div className="wrap"><div className="case-context-grid"><Reveal className="case-info-card"><span className="small-index">01 / THE CHALLENGE</span><h2>What needed to change?</h2><p>{project.problem}</p></Reveal><Reveal className="case-info-card" delay={.1}><span className="small-index">02 / THE ENGINEERING</span><h2>How I approached it</h2><p>{project.approach}</p></Reveal><Reveal className="case-info-card" delay={.17}><span className="small-index">03 / THE OUTPUT</span><h2>What it demonstrates</h2><p>{project.result}</p></Reveal></div><div className="case-section-title"><span className="section-kicker"><span>02</span><i/>THE ARCHITECTURE</span><h2>Inside the workflow.</h2><p>Every stage has a specific responsibility. AI assistance never removes the need for evidence.</p></div><div className="case-step-list">{project.pipeline.map((step,i)=><Reveal className="case-flow-step" key={step} delay={i*.05}><span>{String(i+1).padStart(2,'0')}</span><strong>{step}</strong><CheckCircle2 size={18}/></Reveal>)}</div><div className="case-section-title"><span className="section-kicker"><span>03</span><i/>ENGINEERING DECISIONS</span><h2>What makes it trustworthy.</h2></div><div className="case-features">{project.features.map((feature,i)=><Reveal className="case-feature" key={feature.title} delay={i*.05}><div className="case-feature-icon"><ShieldCheck size={24}/></div><h3>{feature.title}</h3><p>{feature.text}</p></Reveal>)}</div><div className="case-bottom-grid"><Reveal className="case-takeaway"><Lightbulb size={25}/><span className="small-index">THE CORE PRINCIPLE</span><p>“{project.insight}”</p></Reveal><Reveal className="case-stack"><span className="small-index">TECHNOLOGY STACK</span><div className="tag-row">{project.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div><a className="inline-arrow" href={project.repo} target="_blank" rel="noopener noreferrer">Read the complete GitHub README <ExternalLink size={17}/></a></Reveal></div><div className="case-next"><div><span className="small-index">CONTINUE EXPLORING</span><h2>{other.title}</h2></div><Link href={`/projects/${other.slug}`} className="btn btn-ghost">Next project <ArrowUpRight size={18}/></Link></div></div></section>
 </main><Footer/></>;
}
