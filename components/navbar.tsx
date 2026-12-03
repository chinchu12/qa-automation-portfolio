'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {ArrowUpRight, Download, Menu, X} from 'lucide-react';
import {profile} from '@/data/portfolio';
const links=[['Home','home'],['About','about'],['Impact','impact'],['Projects','projects'],['Experience','experience'],['Skills','skills'],['Contact','contact']] as const;
export default function Navbar(){
 const [menu,setMenu]=useState(false);
 const [active,setActive]=useState('home');
 useEffect(()=>{
  const observer=new IntersectionObserver(items=>{
   const visible=items.filter(i=>i.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
   if(visible[0])setActive(visible[0].target.id);
  },{rootMargin:'-20% 0px -58% 0px',threshold:[0,.1,.3]});
  for(const [,id] of links){const el=document.getElementById(id);if(el)observer.observe(el)}
  return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[]);
 return <header className="site-header"><div className="nav-shell wrap">
  <Link href="/#home" className="brand" aria-label="Reshma CR — home"><span className="brand-mark">R<span>.</span></span><span className="brand-name">RESHMA CR <small>QUALITY ENGINEERING</small></span></Link>
  <nav className="desktop-nav" aria-label="Main navigation">{links.map(([name,id])=><Link key={id} href={`/#${id}`} className={active===id?'nav-link current':'nav-link'} aria-current={active===id?'location':undefined}>{name}</Link>)}</nav>
  <div className="nav-actions"><a href={profile.resume} className="nav-resume" download><Download size={15}/> Resume</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="nav-connect" aria-label="LinkedIn profile (opens in new tab)"><ArrowUpRight size={17}/></a><button type="button" className="menu-toggle" aria-expanded={menu} aria-controls="mobile-nav" aria-label={menu?'Close menu':'Open menu'} onClick={()=>setMenu(v=>!v)}>{menu?<X size={23}/>:<Menu size={23}/>}</button></div>
 </div>
 <nav id="mobile-nav" aria-label="Mobile navigation" className={menu?'mobile-nav open':'mobile-nav'} inert={!menu}>{links.map(([name,id])=><Link onClick={()=>setMenu(false)} href={`/#${id}`} key={id}>{name}<ArrowUpRight size={14}/></Link>)}<a href={profile.resume} download onClick={()=>setMenu(false)}>Download CV <Download size={14}/></a></nav>
 </header>
}
