'use client';
import {motion,useReducedMotion} from 'motion/react';
import {Activity,ArrowRight,BrainCircuit,CheckCircle2,GitBranch,ShieldCheck,Terminal} from 'lucide-react';
const steps=[{name:'TEST SUITE',label:'Playwright',icon:Terminal,status:'executed'}, {name:'FAILURE SIGNAL',label:'Evidence capture',icon:Activity,status:'observed'}, {name:'AI ANALYSIS',label:'Context + history',icon:BrainCircuit,status:'assisted'}, {name:'QUALITY GATE',label:'Deterministic rules',icon:ShieldCheck,status:'validated'}];
export default function HeroFlow(){
 const reduce=useReducedMotion();
 return <div className="flow-console" role="img" aria-label="Illustrative quality engineering pipeline. Not live production data.">
  <div className="console-top"><span className="console-dots"><i/><i/><i/></span><span className="mono">quality-pipeline / preview</span><span className="console-live"><span className="soft-dot"/> DESIGN DEMO</span></div>
  <div className="console-head"><div><span className="tiny-label">PIPELINE ORCHESTRATION</span><h3>Release quality, <em>resolved.</em></h3></div><GitBranch className="console-branch" size={25}/></div>
  <div className="pipeline-list">{steps.map((step,i)=>{const Icon=step.icon;return <motion.div className="pipeline-step" key={step.name} initial={reduce?false:{opacity:0,x:18}} animate={{opacity:1,x:0}} transition={{delay:reduce?0:.5+i*.16,duration:.45}}><span className={`pipeline-node node-${i}`}><Icon size={18}/></span><span className="pipeline-step-copy"><span className="tiny-label">{step.name}</span><strong>{step.label}</strong></span><span className="pipeline-status">{step.status}</span><CheckCircle2 className="pipeline-check" size={16}/>{i<steps.length-1&&<span className="pipeline-stem"/>}</motion.div>})}</div>
  <div className="console-result"><div><span className="tiny-label">RELEASE READINESS</span><strong><span className="result-pulse"/> Evidence → Risk → Decision</strong></div><span className="console-result-arrow"><ArrowRight size={19}/></span></div>
  <div className="console-foot"><span><span className="code-purple">const</span> trust = evidence <span className="code-purple">+</span> guardrails;</span><span>00:04 / SIMULATED</span></div>
 </div>
}
