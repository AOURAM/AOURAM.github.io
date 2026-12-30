import React,{useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import FinalSections from './FinalSections';
import {focusAreas,profile,projects} from './content';
import './style.css';
gsap.registerPlugin(ScrollTrigger);

const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
function getMotion(){
  const requested=new URLSearchParams(location.search).get('motion');
  if(requested==='full'||requested==='reduced')return requested;
  try{
    const saved=localStorage.getItem('portfolio-motion');
    if(saved==='full'||saved==='reduced')return saved;
  }catch{}
  return motionQuery.matches?'reduced':'full';
}

function Portfolio({reduced}:{reduced:boolean}){
  const root=useRef<HTMLElement>(null);
  const [chapter,setChapter]=useState("intro");
  const [about,setAbout]=useState(false), [paused,setPaused]=useState(false);
  const [visible,setVisible]=useState(true);
  function switchMode(){
    const next=reduced?'full':'reduced';
    try{localStorage.setItem('portfolio-motion',next)}catch{}
    const url=new URL(location.href);
    url.searchParams.set('motion',next);
    url.hash='intro';
    location.assign(url.href);
  }
  useLayoutEffect(()=>{
    const onVisibility=()=>setVisible(!document.hidden);
    document.addEventListener('visibilitychange',onVisibility);
    const ctx=gsap.context(()=>{
      const mm=gsap.matchMedia();
      mm.add({mobile:'(max-width: 720px)',desktop:'(min-width: 721px)'},({conditions})=>{
        const mobile=conditions?.mobile;
        if(reduced){
          ScrollTrigger.create({trigger:'#about',start:'top 60%',onToggle:s=>setAbout(s.isActive),end:'bottom top'});
          return;
        }
        gsap.from('.reveal span',{yPercent:110,duration:.8,stagger:.09,ease:'power3.out',clearProps:'transform'});
        const track=gsap.timeline({scrollTrigger:{trigger:'.journey',start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true,
          onUpdate:s=>{setAbout(s.progress>.78);setChapter(s.progress<.18?'intro':s.progress<.78?'why':'about')}}});
        const niche = root.current!.querySelector<HTMLElement>('.niche')!;
        const portrait = root.current!.querySelector<HTMLImageElement>('.portrait')!;
        const fit = () => Math.min(niche.clientHeight * .94 / portrait.offsetHeight, niche.clientWidth / portrait.offsetWidth);
        track.to('.intro',{yPercent:-12,opacity:0,duration:.26},.06)
          .to('.hero-art',{scale:.96,duration:.18},0)
          .fromTo('.gateway',{yPercent:105},{yPercent:0,duration:.30,ease:'power2.inOut'},.02)
          .set('.cinema,.hero-art',{visibility:'hidden'},.32)
          .set('.portrait',{opacity:0},.32)
          .fromTo('.why-content',{y:40,opacity:0},{y:0,opacity:1,duration:.20},.18)
          .to('.why-line',{scaleX:1,duration:.35,stagger:.06,ease:'none'},.34)
          .to('.why-content',{scale:.82,opacity:0,duration:.20},.77)
          .to('.gateway',{clipPath:mobile?'inset(22% 19% 20% 19% round 48vw 48vw 2px 2px)':'inset(16% 37% 14% 37% round 22vw 22vw 2px 2px)',duration:.28,ease:'power2.inOut'},.77)
          .to('.gate-caption',{opacity:1,duration:.15},.83)
          .to('.gate-caption',{opacity:0,duration:.20},1.12)
          .to('.wash',{opacity:1,duration:.30},1.02)
          .set('.portrait',{x:()=>niche.offsetLeft+niche.clientWidth/2-portrait.offsetLeft-portrait.offsetWidth/2,
            y:()=>niche.offsetTop+niche.clientHeight-portrait.offsetTop-portrait.offsetHeight,scale:fit},1.04)
          .to('.portrait,.niche',{opacity:1,duration:.24},1.08)
          .fromTo('.about-copy',{opacity:0},{opacity:1,duration:.28},1.10)
          .to('.gate-left',{rotationY:-82,duration:.34,ease:'power2.in'},1.10)
          .to('.gate-right',{rotationY:82,duration:.34,ease:'power2.in'},1.10)
          .to('.gateway',{scale:2.5,opacity:0,duration:.32,ease:'power2.in'},1.15)
          .to('.foot-line',{scaleX:1,duration:1.5,ease:'none'},0);
        gsap.fromTo('.panorama',{xPercent:0},{xPercent:-50,duration:48,ease:'none',repeat:-1});

      });
      return ()=>mm.revert();
    },root);
    return ()=>{ctx.revert();document.removeEventListener('visibilitychange',onVisibility);};
  },[]);
  const [pastIntro,setPastIntro]=useState(false);
  useLayoutEffect(()=>{const trigger=ScrollTrigger.create({trigger:".journey",start:"bottom top",onToggle:s=>setPastIntro(s.isActive),end:"max"});return ()=>trigger.kill()},[]);
  const away=about||chapter!=="intro"||pastIntro;
  useLayoutEffect(()=>{
    gsap.getTweensOf('.panorama').forEach(t=>t.paused(away||paused||!visible||reduced));
  },[away,paused,reduced,visible]);
  const pages=[['intro','Intro'],['why','Why me'],['about','About'],['projects','Projects'],['skills','Skills'],['career','Journey'],['recognition','Recognition'],['contact','Contact']];
  const [menuOpen,setMenuOpen]=useState(false);
  useLayoutEffect(()=>{
    if(!menuOpen)return;
    const close=()=>setMenuOpen(false);
    const escape=(event:KeyboardEvent)=>{if(event.key==='Escape'){close();document.getElementById('menu-toggle')?.focus()}};
    window.addEventListener('keydown',escape);
    window.addEventListener('scroll',close,{passive:true});
    return ()=>{window.removeEventListener('keydown',escape);window.removeEventListener('scroll',close)};
  },[menuOpen]);
  const navigate=(destination:string)=>{
    setMenuOpen(false);
    const journey=root.current!.querySelector<HTMLElement>('.journey')!;
    const target=reduced&&destination==="about"&&matchMedia("(max-width:720px)").matches?root.current!.querySelector(".portrait"):document.getElementById(destination);
    const distance=journey.offsetHeight-innerHeight;
    const y=destination==='intro'?0:destination==='why'&&!reduced?distance*.36:destination==='about'&&!reduced?distance:target?window.scrollY+target.getBoundingClientRect().top-(reduced&&["why","about"].includes(destination)?root.current!.querySelector("header")!.offsetHeight+12:0):0;
    window.scrollTo({top:y,behavior:reduced?'instant':'smooth'});
    history.replaceState(null,'','#'+destination);
  };
  useLayoutEffect(()=>{if(location.hash&&location.hash!=='#intro'){const timer=setTimeout(()=>navigate(location.hash.slice(1)),150);return()=>clearTimeout(timer)}},[reduced]);
  return <main ref={root} className={about?'in-about':chapter==='why'?'in-expertise':''}>
    <a href="#about" className="skip" onClick={e=>{e.preventDefault();navigate('about')}}>Skip to About</a>
    <header><a href="#intro" onClick={e=>{e.preventDefault();navigate('intro')}} className="brand">Maroua El Messari<span>.</span></a>
      <div className="phone-links">
        <a href="#projects" onClick={e=>{e.preventDefault();navigate('projects')}}>Projects</a>
        <button id="menu-toggle" aria-expanded={menuOpen} aria-controls="section-menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?'Close':'Menu'}</button>
      </div>
      <nav id="section-menu" data-open={menuOpen} aria-label="Portfolio sections">{pages.map(([d,label])=><a href={'#'+d} key={d} onClick={e=>{e.preventDefault();navigate(d)}}>{label}</a>)}<button className="motion-switch" onClick={switchMode}>{reduced?'Enable animations':'Reduce motion'}</button></nav>
      <a className="gh" href="https://github.com/AOURAM">GitHub <span aria-hidden="true" className="out-arrow"/></a></header>
    <div className="journey"><div className="stage">
      <div className="wash"/>
      <div className="cinema" inert={!reduced&&chapter!=="intro"}>
        <div className="panorama">{[0,1].map(copy=><div className="strip" key={copy} aria-hidden={!!copy}>
          {projects.map((item,i)=><a className={'film '+(i===1?'film-b':'film-a')} key={item.title} href={item.demo||item.link} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
            <figure><div className="glass"><img src={'/media/'+item.media} alt=""/></div><figcaption>{item.title}</figcaption></figure>
          </a>)}
        </div>)}</div>
      </div>
      <div className="gateway" ><div className="gate-left"/><div className="gate-right"/><span className="gate-caption">About</span><section id="why" className="why-content" inert={!reduced&&chapter!=="why"}><p className="eyebrow"><i/> Why me</p><h2>From data to <em>decisions.</em></h2><p>I approach problems from both a data and a software engineering perspective. I am interested not only in what data can reveal, but also in building the systems that collect, process and transform it into useful information.</p><div className="why-triad">{focusAreas.map(area=><div key={area.title}><i className="why-line"/><span>{area.title}</span><p>{area.text}</p></div>)}</div><small>Scroll to open the doorway</small></section></div>
      <div className="niche" aria-hidden="true"/>
      <div className="hero-art"><img src="/media/intro-cutout.webp" alt="Illustrated portrait of Maroua in a red sweater" fetchPriority="high"/></div>
      <img className="portrait" src="/media/portrait.png" alt="Maroua El Messari in a blue blazer" fetchPriority="high"/>
      <section className="intro" id="intro" inert={!reduced&&chapter!=="intro"}><p className="eyebrow"><i/> Maroua El Messari</p><h1 id="intro-title" tabIndex={-1}><span className="reveal"><span>Data &amp;</span></span><span className="reveal"><span><em>software<span className="accent">.</span></em></span></span></h1><p className="lede hero-subtitle">Computer Science graduate focused on analytics, data engineering and Python.</p><p className="hero-description">I turn trade and financial data into interactive tools for comparing risks and testing decisions.</p><div className="hero-actions">{reduced&&<button className="action primary-action" onClick={switchMode}>▶ Play animations</button>}<a className="action primary-action" href="#projects" onClick={e=>{e.preventDefault();navigate('projects')}}>Explore my work <span>↓</span></a><a className="action" href="#about" onClick={e=>{e.preventDefault();navigate('about')}}>About me <span>↓</span></a></div></section>
      <section className="about-copy" id="about" inert={!about&&!reduced}><p className="eyebrow"><i/> About me</p><h2 id="about-title" tabIndex={-1}>Maroua<br/><em>El Messari.</em></h2><div className="about-paragraphs"><p>I studied Computer Science at Hubei University of Technology in Wuhan, China. For my graduation project, I built Huaxia, a platform that helps international students find their way around a new city.</p><p>Today I use Python, SQL and Power BI to explore trade and financial data. My automotive project lets you test how changing suppliers could affect Morocco’s import risks.</p></div><dl className="profile-details">{profile.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
      <footer><span>{chapter==='about'?'About':chapter==='why'?'Why me':'Introduction'}</span><b><i className="foot-line"/></b><button aria-pressed={paused} hidden={reduced||away} onClick={()=>setPaused(!paused)}>{paused?'Resume motion':'Pause motion'}</button></footer>
    </div></div>
    <FinalSections reduced={reduced}/>
  </main>;
}
const app=createRoot(document.getElementById('root')!);
function renderPortfolio(){
  const mode=getMotion();
  document.documentElement.dataset.motion=mode;
  app.render(<Portfolio key={mode} reduced={mode==='reduced'}/>);
}
renderPortfolio();
motionQuery.addEventListener('change',renderPortfolio);
