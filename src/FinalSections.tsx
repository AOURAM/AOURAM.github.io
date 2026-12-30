import React, {useEffect,useRef,useState} from 'react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import {Bubbles} from './Expertise';

import {projects,milestones,skillFamilies,certificates,contact} from './content';

const projectLengths=projects.map(p=>p.beats.length+1);
const totalBeats=projectLengths.reduce((sum,n)=>sum+n,0);

function useProgress(ref:React.RefObject<HTMLElement|null>,reduced:boolean){
 const [progress,setProgress]=useState(0),[active,setActive]=useState(false);
 useEffect(()=>{
  const el=ref.current;if(!el)return;
  const visibility=ScrollTrigger.create({trigger:el,start:'top bottom',end:'bottom top',onToggle:s=>setActive(s.isActive)});
  setActive(visibility.isActive);
  if(reduced)return()=>visibility.kill();
  const track=ScrollTrigger.create({trigger:el,start:'top top',end:'bottom bottom',onUpdate:s=>setProgress(s.progress)});
  setProgress(track.progress);
  return()=>{visibility.kill();track.kill()};
 },[reduced,ref]);
 return {progress,active};
}

function Projects({reduced}:{reduced:boolean}){
 const ref=useRef<HTMLElement>(null),{progress}=useProgress(ref,reduced);
 const chapter=Math.min(totalBeats-1,Math.floor(progress*totalBeats));
 const startOf=(index:number)=>projectLengths.slice(0,index).reduce((sum,n)=>sum+n,0);
 const selected=projectLengths.findIndex((_,i)=>chapter<startOf(i+1));
 const beat=chapter-startOf(selected);
 function jump(index:number,story=0){
   const node=ref.current!;
   const offset=startOf(index);
   window.scrollTo({top:window.scrollY+node.getBoundingClientRect().top+(node.offsetHeight-innerHeight)*((offset+story+.15)/totalBeats),behavior:'smooth'});
 }
 return <section id="projects" ref={ref} className="chapter project-chapter dark">
   <div className="chapter-screen project-screen">
     <div className="chapter-heading"><p className="eyebrow"><i/> Selected projects</p><span className="chapter-counter">{(reduced?'':String(selected+1).padStart(2,'0')+' / ')+String(projects.length).padStart(2,'0')}</span></div>
     <div className="project-stack">
     {projects.map((project,i)=><article key={project.title} className={'project-stage'+(selected===i?' selected':'')} inert={!reduced&&selected!==i}>
       <div className="project-story">
       <span className="project-status">{project.status}</span><h2>{project.title}</h2><p className="project-hook">{project.hook}</p>
       <div className="beats">
         {project.beats.map((story,j)=><div key={story.title} className={'beat'+(beat===j?' showing':'')} inert={!reduced&&beat!==j}>
           <p className="eyebrow"><i/> {story.title}</p><p>{story.text}</p>{story.details&&<ul className="diagnostic-list">{story.details.map(detail=><li key={detail}>{detail}</li>)}</ul>}
         </div>)}
         <div className={'beat tech-beat'+(beat===project.beats.length?' showing':'')} inert={!reduced&&beat!==project.beats.length}>
           <p className="eyebrow"><i/> Technology {project.media==='fri.png'?'direction':'stack'}</p>
           <div className="tech-groups">{project.stack.map(group=><div key={group.label}><b>{group.label}</b><p>{group.tools.join(' · ')}</p></div>)}</div>
         </div>
       </div>
       {!reduced&&<div className="beat-dots" aria-label={'Story beat '+(beat+1)+' of '+projectLengths[i]}>
         {Array.from({length:projectLengths[i]},(_,j)=><button key={j} type="button" className={j===beat?'current':''} onClick={()=>jump(i,j)} aria-label={'Read '+(project.beats[j]?.title??'technologies')} aria-pressed={j===beat}/>)}
       </div>}
       <div className="project-actions">{project.link&&<a className="action" target="_blank" rel="noopener noreferrer" href={project.link}>View on GitHub <span aria-hidden="true" className="out-arrow"/></a>}{project.demo&&<a className="action" target="_blank" rel="noopener noreferrer" href={project.demo}>{project.media==='automotive.jpg'?'Open dashboard':'Live demo'} <span aria-hidden="true" className="out-arrow"/></a>}</div>
       </div>
       <a href={project.demo||project.link} target="_blank" rel="noopener noreferrer" aria-label={"Open "+project.title+" in a new tab"} className="project-window">
       <img src={'/media/'+project.media} alt={project.media==='automotive.jpg'?'Executive view of Morocco’s automotive exports and production':project.media==='fri.png'?'Financial Risk Intelligence development dashboard':'Huaxia AI Platform live landing page'}/>
       <small className="project-caption">{project.media==='automotive.jpg'?'Executive view · 2025 trade data':project.media==='fri.png'?'Financial Risk · Illustrative data':'Student platform · Live demo'}</small></a>
     </article>)}
     </div>
     {!reduced&&<div className="project-tabs">{projects.map((project,i)=><button className={selected===i?'selected':''} aria-pressed={selected===i} key={project.title} onClick={()=>jump(i)}>{['Automotive','Huaxia AI','Financial Risk'][i]}</button>)}</div>}
   </div>
 </section>;
}

function Skills({reduced}:{reduced:boolean}){
 const ref=useRef<HTMLElement>(null),{progress,active}=useProgress(ref,reduced);
 return <section id="skills" className="chapter skills-chapter light" ref={ref}>
 <div className="chapter-screen skills-screen"><div className="chapter-heading"><p className="eyebrow"><i/> Technical skills</p></div>
 <h2>The technology <em>behind my work.</em></h2><p>I combine programming, data management and software development to build practical, data-driven applications.</p><div className="skill-legend">{skillFamilies.map((family,i)=><span className={"legend-family family-"+i} key={family.name}><i/>{family.name}</span>)}</div>
 <Bubbles active={active} progress={progress} still={reduced}/><small>{reduced?'Drag a bubble onto another to swap them. Use arrow keys to move.':'Drag or throw the bubbles. Move a focused bubble using the arrow keys.'}</small>
 </div></section>
}

function Career({reduced}:{reduced:boolean}){
 const ref=useRef<HTMLElement>(null),{progress}=useProgress(ref,reduced);
 const active=Math.min(milestones.length-1,Math.floor(progress*milestones.length)), angle=progress*270-135;
 return <section id="career" className="chapter career-chapter blue" ref={ref}><div className="chapter-screen career-screen">
 <div className="chapter-heading"><p className="eyebrow"><i/> Career journey</p></div><h2>Learning, building,<br/><em>evolving.</em></h2>
 <div className="career-grid"><div className="dial" aria-hidden="true"><svg viewBox="0 0 360 360"><circle cx="180" cy="180" r="151" fill="none" stroke="#496880" strokeWidth="1"/><circle cx="180" cy="180" r="139" fill="none" stroke="#e8f1f6" strokeWidth="2" pathLength="100" strokeDasharray={(progress*75+1)+' 100'} transform="rotate(-135 180 180)"/>{Array.from({length:48},(_,i)=><line key={i} x1="180" y1={i%4===0?34:39} x2="180" y2="48" stroke="#496880" transform={'rotate('+i*7.5+' 180 180)'}/>)}
 <g transform={'rotate('+angle+' 180 180)'}><line x1="180" y1="180" x2="180" y2="43" stroke="#203b51" strokeWidth="2"/><circle cx="180" cy="43" r="5" fill="#203b51"/></g><circle cx="180" cy="180" r="5" fill="#203b51"/></svg><div className="dial-center">{milestones[active].date}</div></div>
 <div className="milestone-list">{milestones.map((m,i)=><article key={m.name} className={active===i?'selected':''}><p className="eyebrow">{m.detail}</p><h3>{m.name}</h3><p>{m.text}</p></article>)}</div></div>
 </div></section>;
}

function Recognition(){
 return <section id="recognition" className="chapter recognition-chapter dark"><div className="chapter-screen recognition-screen">
 <div className="chapter-heading"><p className="eyebrow"><i/> Certifications &amp; recognition</p></div><div className="recognition-grid">
 <div><h2>Knowledge<br/><em>demonstrated.</em></h2><p className="recognition-description">Continuous learning, practical application and verified technical achievements.</p>
 {certificates.map(cert=><div className="recognition-row" key={cert.title}><span>{cert.issuer} · {cert.date}</span><h3>{cert.title}</h3><p>{cert.description}</p>{cert.verification&&<a className="action" href={cert.verification}>Verify certificate <span aria-hidden="true" className="out-arrow"/></a>}</div>)}</div>
 <figure className="cert"><img src={certificates[0].image} alt="HackerRank SQL Advanced certificate awarded to Maroua El Messari on December 16, 2026"/></figure></div>
 </div></section>;
}
function Contact(){
 const [copyStatus,setCopyStatus]=useState('');
 async function copyEmail(){
   if(!contact.email)return;
   try{await navigator.clipboard.writeText(contact.email);setCopyStatus('Email copied.')}
   catch{setCopyStatus('Could not copy automatically. Select the email address to copy it.')}
 }
 return <section id="contact" className="chapter contact-chapter dark"><div className="chapter-screen contact-screen">
 <p className="eyebrow"><i/> Contact</p><h2>Let's build<br/><em>something meaningful.</em></h2>
 <p className="contact-description">I'm interested in opportunities in data analytics, data engineering and Python backend development. I welcome professional connections, technical collaborations and conversations about data-driven solutions.</p><p>Maroua El Messari</p>
 {contact.email&&<div className="contact-email"><a href={'mailto:'+contact.email}>{contact.email}</a><button className="action" type="button" onClick={copyEmail}>Copy email</button></div>}
 <p className="copy-status" role="status">{copyStatus}</p>
 <div className="contact-links"><a href="https://github.com/AOURAM" className="action">GitHub <span aria-hidden="true" className="out-arrow"/></a><a href="https://www.linkedin.com/in/maroua-el-messari-5866ab384/" className="action">LinkedIn <span aria-hidden="true" className="out-arrow"/></a>{contact.cv&&<a href={contact.cv} download className="action">Download CV ↓</a>}</div>
 <div className="contact-end"><span>© 2026 Maroua El Messari</span><a href="#intro" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:document.documentElement.dataset.motion==='reduced'?'instant':'smooth'})}}>Back to top ↑</a></div></div></section>
}
export default function FinalSections({reduced}:{reduced:boolean}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(reduced)return;
  const context=gsap.context(()=>{
   for(const screen of Array.from(ref.current!.querySelectorAll<HTMLElement>('.chapter-screen'))){
    gsap.fromTo(screen,{clipPath:'inset(8% 0 0 round 24% 24% 0 0)'},{clipPath:'inset(0% 0 0 round 0% 0% 0 0)',ease:'none',scrollTrigger:{trigger:screen.parentElement,start:'top bottom',end:'top top',scrub:true}});
   }
   gsap.from('.cert',{rotationY:-20,xPercent:12,scale:.92,scrollTrigger:{trigger:'.recognition-chapter',start:'top bottom',end:'top top',scrub:true}});
  },ref);return()=>context.revert();
 },[reduced]);
 return <div ref={ref} className="final-sections"><Projects reduced={reduced}/><Skills reduced={reduced}/><Career reduced={reduced}/><Recognition/><Contact/></div>;
}

