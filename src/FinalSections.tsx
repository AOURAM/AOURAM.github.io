import React, {useEffect,useRef,useState} from 'react';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import gsap from 'gsap';
import {Bubbles} from './Expertise';

const projects=[
 {title:'Huaxia AI Platform',status:'Completed',hook:'Information and services for international students.',
  media:'huaxia',beats:['International students need a place to find relevant information and services.','Huaxia AI brings information and services together in a single student platform.','The platform is completed. The working project is shown in the recorded demonstration.'],link:'https://github.com/AOURAM/huaxia-ai-platform'},
 {title:'Financial Risk Intelligence',status:'In development',hook:'Making financial documents easier to understand.',
  media:'fri',beats:['Financial documents and indicators need to be organized for review.','The platform is being developed for document analysis and five planned diagnostics.','The current dashboard is shown here. The project is in development, and final diagnostic results are pending.'],link:null},
];
const beats=['The problem','Technical implementation','The result / status'];
const milestones=[
 {date:'2026',name:'Computer Science',detail:'Hubei University of Technology (HBUT) · Graduation',text:'Computer Science graduate.'},
 {date:'Dec 2026',name:'SQL (Advanced)',detail:'16 December 2026 · HackerRank',text:'Passed the SQL advanced skill certification test.'},
 {date:'Now',name:'Data & software',detail:'Current professional focus',text:'Data engineering, data analytics and software development. Financial Risk Intelligence is in development.'},
];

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
 const ref=useRef<HTMLElement>(null), {progress,active}=useProgress(ref,reduced);
 const chapter=Math.min(5,Math.floor(progress*6)),selected=Math.floor(chapter/3),beat=chapter%3;
 const video=useRef<HTMLVideoElement>(null);
 useEffect(()=>{const v=video.current;if(!v)return;if(active&&!reduced&&selected===0&&!document.hidden)v.play().catch(()=>{});else v.pause()},[active,reduced,selected]);
 function jump(index:number){const node=ref.current!;window.scrollTo({top:(window.scrollY+node.getBoundingClientRect().top)+(node.offsetHeight-innerHeight)*(index/2+.01),behavior:'smooth'})}
 return <section id="projects" ref={ref} className="chapter project-chapter dark">
   <div className="chapter-screen project-screen">
     <div className="chapter-heading"><p className="eyebrow"><i/> Core projects</p><span className="chapter-counter">{reduced?'02':String(selected+1).padStart(2,'0')+' / 02'}</span></div>
     <div className="project-stack">
     {projects.map((project,i)=><article key={project.title} className={'project-stage'+(selected===i?' selected':'')} inert={!reduced&&selected!==i}>
       <div className="project-story"><span className="project-status">{project.status}</span><h2>{project.title}</h2><p className="project-hook">{project.hook}</p>
       <div className="beats">{project.beats.map((text,j)=><div key={j} className={'beat'+(beat===j?' showing':'')}><p className="eyebrow"><i/> {beats[j]}</p><p>{text}</p></div>)}</div>
       {!reduced&&<div className="beat-dots" aria-label={'Story beat '+(beat+1)+' of 3'}>{beats.map((name,j)=><i key={name} className={j===beat?'current':''}/>)}</div>}
       {project.link&&<a className="action" href={project.link}>View on GitHub <span>↗</span></a>}</div>
       <div className="project-window" style={reduced?undefined:{transform:'perspective(1000px) rotateY('+(selected===i?(-7+beat*3):0)+'deg) translateY('+(selected===i?0:28)+'px)'}}>
       <div className="window-bar"><span>•••</span><small>{project.title}</small></div>
       {project.media==='huaxia'?<video ref={video} src="/media/huaxia.mp4" poster="/media/huaxia-poster.jpg" controls muted loop playsInline preload="metadata" aria-label="Huaxia AI Platform project demonstration"/>:<img src="/media/fri.png" alt="Financial Risk Intelligence current demonstration dashboard"/>}
       <small className="project-caption">{project.media==='fri'?'Development screenshot · illustrative demo data':'Recorded platform demonstration'}</small></div>
     </article>)}
     </div>
     {!reduced&&<div className="project-tabs">{projects.map((p,i)=><button className={selected===i?'selected':''} key={p.title} onClick={()=>jump(i)}>{String(i+1).padStart(2,'0')} · {p.title}</button>)}</div>}
   </div>
 </section>;
}

function Skills({reduced}:{reduced:boolean}){
 const ref=useRef<HTMLElement>(null),{progress,active}=useProgress(ref,reduced);
 return <section id="skills" className="chapter skills-chapter light" ref={ref}>
 <div className="chapter-screen skills-screen"><div className="chapter-heading"><p className="eyebrow"><i/> Technical skills</p></div>
 <h2>The stack, <em>in your hands.</em></h2><p>Python and backend development · SQL and databases · software engineering</p>
 <Bubbles active={active} progress={progress} still={reduced}/><small>{reduced?'Technologies':'Drag or throw the bubbles. Move a focused bubble using the arrow keys.'}</small>
 </div></section>
}

function Career({reduced}:{reduced:boolean}){
 const ref=useRef<HTMLElement>(null),{progress}=useProgress(ref,reduced);
 const active=Math.min(2,Math.floor(progress*3)), angle=progress*220-110;
 return <section id="career" className="chapter career-chapter blue" ref={ref}><div className="chapter-screen career-screen">
 <div className="chapter-heading"><p className="eyebrow"><i/> Career journey</p></div><h2>Education &amp;<br/><em>what comes next.</em></h2>
 <div className="career-grid"><div className="dial" aria-hidden="true"><svg viewBox="0 0 360 360"><circle cx="180" cy="180" r="151" fill="none" stroke="#496880" strokeWidth="1"/><circle cx="180" cy="180" r="139" fill="none" stroke="#e8f1f6" strokeWidth="2" pathLength="100" strokeDasharray={(progress*62+1)+' 100'} transform="rotate(-110 180 180)"/>{Array.from({length:48},(_,i)=><line key={i} x1="180" y1={i%4===0?34:39} x2="180" y2="48" stroke="#496880" transform={'rotate('+i*7.5+' 180 180)'}/>)}
 <g transform={'rotate('+angle+' 180 180)'}><line x1="180" y1="180" x2="180" y2="43" stroke="#203b51" strokeWidth="2"/><circle cx="180" cy="43" r="5" fill="#203b51"/></g><circle cx="180" cy="180" r="5" fill="#203b51"/></svg><div className="dial-center">{milestones[active].date}</div></div>
 <div className="milestone-list">{milestones.map((m,i)=><article key={m.name} className={active===i?'selected':''}><p className="eyebrow">{m.detail}</p><h3>{m.name}</h3><p>{m.text}</p></article>)}</div></div>
 </div></section>;
}

function Recognition(){
 return <section id="recognition" className="chapter recognition-chapter dark"><div className="chapter-screen recognition-screen">
 <div className="chapter-heading"><p className="eyebrow"><i/> Certifications &amp; achievements</p></div><div className="recognition-grid"><div><h2>Learning,<br/><em>documented.</em></h2><div className="recognition-row"><span>HackerRank · 16 Dec 2026</span><h3>SQL (Advanced)</h3><p>Certificate of accomplishment</p></div></div><figure className="cert"><img src="/media/sql-certificate.png" alt="HackerRank SQL Advanced certificate awarded to Maroua El Messari on December 16, 2026"/></figure></div>
 </div></section>;
}
function Contact(){
 return <section id="contact" className="chapter contact-chapter dark"><div className="chapter-screen contact-screen"><p className="eyebrow"><i/> Contact</p><h2>Let’s talk<br/><em>data &amp; software.</em></h2><p>Maroua El Messari</p><div className="contact-links"><a href="https://github.com/AOURAM" className="action">GitHub ↗</a><a href="https://www.linkedin.com/in/maroua-el-messari-5866ab384/" className="action">LinkedIn ↗</a></div><div className="contact-end"><span>© 2026 Maroua El Messari</span><a href="#intro" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}>Back to top ↑</a></div></div></section>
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

