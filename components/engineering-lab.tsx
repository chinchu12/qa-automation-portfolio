'use client';
import {useEffect,useState} from 'react';
import {Activity,Check,ChevronRight,Play,RotateCcw,ShieldAlert,ShieldCheck,Terminal, X} from 'lucide-react';
import {useReducedMotion} from 'motion/react';

type Scenario='accepted'|'rejected';
const shared=[
 {label:'Execute automated test',note:'Playwright attempts a UI action with an outdated locator.',log:'RUN  search-page.spec.ts  →  locator not found'},
 {label:'Capture failure evidence',note:'The failure, intended action and DOM context are collected.',log:'CAPTURE  action=fill  selector=role:textbox[name="Search products"]'},
 {label:'Classify & suggest',note:'An AI assistant proposes an alternative based on the observed context.',log:'AI  class=AUTOMATION_DEFECT  candidate=placeholder:"Search catalogue"'},
 {label:'Validate guardrails',note:'The candidate must exist in DOM evidence, match the action and meet the confidence threshold.',log:'CHECK  DOM evidence + compatible action + confidence >= 0.90'},
 {label:'Record decision',note:'Only verified suggestions can be retried. Every attempt leaves an auditable result.',log:'REPORT  decision saved with evidence and classification'},
];
export default function EngineeringLab(){
 const [scenario,setScenario]=useState<Scenario>('accepted');
 const [step,setStep]=useState(-1);
 const [running,setRunning]=useState(false);
 const reduce=useReducedMotion();
 useEffect(()=>{
  if(!running)return;
  if(reduce){setStep(4);setRunning(false);return;}
  const id=window.setInterval(()=>setStep(old=>old+1),940);
  return ()=>window.clearInterval(id);
 },[running,reduce]);
 useEffect(()=>{if(step>=4)setRunning(false)},[step]);
 const reset=(next?:Scenario)=>{setRunning(false);setStep(-1);if(next)setScenario(next)};
 const start=()=>{setStep(0);setRunning(true)};
 const accepted=scenario==='accepted';
 const passed=step>=4&&accepted;
 const rejected=step>=4&&!accepted;
 const log=shared.slice(0,Math.max(0,step+1)).map((s,i)=>{
   if(i===2&&!accepted)return 'AI  candidate=role:button[name="Submit"]  confidence=0.72';
   if(i===3)return accepted?'CHECK  DOM=pass  action=pass  confidence=0.98  → ACCEPT':'CHECK  DOM=pass  action=FAIL  confidence=0.72  → REJECT';
   if(i===4)return accepted?'REPORT  validated locator retry → PASS · audit saved':'REPORT  unsafe suggestion rejected · original error preserved';
   return s.log;
 });
 return <div className="lab-shell"><div className="lab-topbar"><div className="console-dots"><i/><i/><i/></div><span className="mono">quality-lab / interactive.ts</span><span className="demo-badge">EDUCATIONAL SIMULATION</span></div>
  <div className="lab-inner"><div className="lab-left"><div className="lab-heading"><span className="tiny-label">CHOOSE A FAILURE SCENARIO</span><h3>Try the guardrails.</h3><p>Run a controlled test failure to see what happens when an AI suggestion is validated—or rejected.</p></div>
    <div className="scenario-toggle" role="group" aria-label="Demo scenario"><button className={accepted?'chosen':''} disabled={running} onClick={()=>reset('accepted')} aria-pressed={accepted}><Check size={15}/> Safe recovery</button><button className={!accepted?'chosen':''} disabled={running} onClick={()=>reset('rejected')} aria-pressed={!accepted}><X size={15}/> Unsafe suggestion</button></div>
    <ol className="lab-steps">{shared.map((s,i)=><li key={s.label} className={`${i===step?'now ':''}${i<step?'complete':''}`}><span className="lab-step-icon">{i<step?<Check size={15}/>:i===step?<Activity size={15}/>:String(i+1).padStart(2,'0')}</span><div><strong>{s.label}</strong><p>{s.note}</p></div>{i===step&&running?<span className="step-spinner"/>:null}</li>)}</ol>
    <div className="lab-buttons"><button className="btn btn-primary" onClick={start} disabled={running} aria-label="Run simulated QA test"><Play size={16}/> {running?'Running demo…':'Run demo test'}</button><button className="btn btn-ghost" onClick={()=>reset()} disabled={running}><RotateCcw size={16}/> Reset</button></div></div>
    <div className="lab-right"><div className="terminal-head"><Terminal size={17}/> SIMULATED EXECUTION LOG <span>{step>=0?`0${Math.min(step+1,5)} / 05`:'READY'}</span></div><div className="terminal-content" aria-live="polite" aria-atomic="false"><p className="terminal-comment">// No external tests, AI API calls or live CI systems are running.</p>{step===-1?<p className="terminal-idle">$ Press “Run demo test” to begin<span className="terminal-caret">▋</span></p>:log.map((l,i)=><p className="terminal-line" key={`${scenario}-${i}`}><span className="line-num">{String(i+1).padStart(2,'0')}</span><ChevronRight size={14} className="terminal-chevron"/><span>{l}</span></p>)}{running&&<p className="terminal-idle">$ processing… <span className="terminal-caret">▋</span></p>}</div><div className={`lab-outcome ${passed?'pass':''} ${rejected?'reject':''}`} role="status"><span className="outcome-icon">{passed?<ShieldCheck size={23}/>:rejected?<ShieldAlert size={23}/>:<Activity size={23}/>}</span><div><span className="tiny-label">QUALITY DECISION</span><strong>{passed?'RETRY APPROVED':rejected?'SUGGESTION REJECTED':running?'VALIDATION IN PROGRESS':'AWAITING EVIDENCE'}</strong><p>{passed?'Verified: DOM matches, confidence 0.98, action compatible.':rejected?'Rejected: confidence 0.72 and incompatible target. No silent healing.':'Rules—not an AI guess—determine whether to proceed.'}</p></div></div><div className="lab-footnote">This is a simplified, deterministic UI simulation of the guardrail principles documented in the public framework. It does not call the model or execute Playwright.</div></div></div>
 </div>
}
