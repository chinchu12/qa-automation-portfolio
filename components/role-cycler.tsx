'use client';
import {useEffect,useState} from 'react';
import {motion,useReducedMotion,AnimatePresence} from 'motion/react';
import {profile} from '@/data/portfolio';
export default function RoleCycler(){
 const [index,setIndex]=useState(0);
 const reduce=useReducedMotion();
 useEffect(()=>{if(reduce)return; const t=setInterval(()=>setIndex(v=>(v+1)%profile.roles.length),3500);return()=>clearInterval(t)},[reduce]);
 return <span className="role-cycle" aria-label="QA Automation, SDET and AI Quality Engineering"><AnimatePresence mode="wait"><motion.span key={index} initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={reduce?undefined:{opacity:0,y:-12}} transition={{duration:.3}} aria-hidden="true">{profile.roles[index]}</motion.span></AnimatePresence></span>
}
