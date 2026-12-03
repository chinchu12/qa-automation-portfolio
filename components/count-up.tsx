'use client';
import {useEffect,useState} from 'react';
import {useInView,useReducedMotion} from 'motion/react';
import {useRef} from 'react';
export default function CountUp({value}:{value:string}){
 const ref=useRef<HTMLElement>(null);
 const visible=useInView(ref,{once:true,amount:.5});
 const reduce=useReducedMotion();
 const digits=Number.parseInt(value,10);
 const suffix=value.replace(/^\d+/, '');
 const [shown,setShown]=useState(value);
 useEffect(()=>{
  if(!visible)return;
  if(reduce||!Number.isFinite(digits)) {setShown(value);return;}
  let frame=0;
  let start:number|undefined;
  const animate=(ts:number)=>{
   if(start===undefined)start=ts;
   const p=Math.min(1,(ts-start)/900);
   const eased=1-Math.pow(1-p,3);
   setShown(`${Math.round(digits*eased)}${suffix}`);
   if(p<1)frame=window.requestAnimationFrame(animate);
  };
  frame=window.requestAnimationFrame(animate);
  return()=>window.cancelAnimationFrame(frame);
 },[visible,reduce,digits,suffix,value]);
 return <strong ref={ref}>{shown}</strong>
}
