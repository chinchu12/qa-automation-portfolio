'use client';
import {motion, useReducedMotion} from 'motion/react';
import type {ReactNode} from 'react';
export function Reveal({children,className='',delay=0}:{children:ReactNode;className?:string;delay?:number}){
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={reduce?false:{opacity:0,y:26}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.13}} transition={{duration:reduce?0:.65, delay:reduce?0:delay,ease:[.2,.65,.2,1] as const}}>{children}</motion.div>
}
