'use client';
import {motion,useReducedMotion} from 'motion/react';
import {Activity,BrainCircuit,Check,GitBranch,Layers3,ShieldCheck,Workflow} from 'lucide-react';
import type {Project} from '@/data/portfolio';
export default function ProjectDiagram({project,large=false}:{project:Project;large?:boolean}){
 const reduce=useReducedMotion();
 const icons=[Activity,GitBranch,Workflow,Layers3,BrainCircuit,ShieldCheck,Check];
 return <div className={`project-diagram ${project.accent} ${large?'diagram-large':''}`} role="img" aria-label={`${project.title} architecture: ${project.pipeline.join(' to ')}`}>
  <div className="diagram-label"><span className="soft-dot"/> SYSTEM ARCHITECTURE <span> / DEMONSTRATION</span></div>
  <div className="diagram-track">{project.pipeline.map((p,i)=>{const Icon=icons[i]||Check;return <div className="diagram-track-item" key={p}><motion.div className="diagram-node" initial={reduce?false:{opacity:0,scale:.8}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{delay:i*.08}}><Icon size={large?20:17}/></motion.div><span>{p}</span>{i<project.pipeline.length-1&&<div className="diagram-connector"><span className="diagram-signal"/></div>}</div>})}</div>
  <div className="diagram-terminal"><span className="prompt">$</span> quality.validate(<span className="code-purple">"evidence-first"</span>) <span className="terminal-caret">▋</span></div>
 </div>
}
