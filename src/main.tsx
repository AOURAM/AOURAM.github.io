import React,{useLayoutEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import FinalSections from './FinalSections';
import {focusAreas,profile} from './content';
import './style.css';
gsap.registerPlugin(ScrollTrigger);

function Portfolio(){
  const root=useRef<HTMLElement>(null);
  const [chapter,setChapter]=useState("intro");
  const [about,setAbout]=useState(false), [paused,setPaused]=useState(false);
  const [visible,setVisible]=useState(true),[reduced,setReduced]=useState(false);
  useLayoutEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    const onChange=()=>setReduced(media.matches);
    onChange(); media.addEventListener('change',onChange);
    const onVisibility=()=>setVisible(!document.hidden);
    document.addEventListener('visibilitychange',onVisibility);
    const ctx=gsap.context(()=>{
      const mm=gsap.matchMedia();
      mm.add({mobile:'(max-width: 720px)', reduce:'(prefers-reduced-motion: reduce)',desktop:'(min-width: 721px)'},({conditions})=>{
        const mobile=conditions?.mobile;
        if(conditions?.reduce){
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
          .to('.portrait',{scale:.96,duration:.18},0)
          .fromTo('.gateway',{yPercent:105},{yPercent:0,duration:.30,ease:'power2.inOut'},.02)
          .set('.cinema',{visibility:'hidden'},.32)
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
          .fromTo('.about-copy',{y:24,opacity:0},{y:0,opacity:1,duration:.28},1.10)
          .to('.gate-left',{rotationY:-82,duration:.34,ease:'power2.in'},1.10)
          .to('.gate-right',{rotationY:82,duration:.34,ease:'power2.in'},1.10)
          .to('.gateway',{scale:2.5,opacity:0,duration:.32,ease:'power2.in'},1.15)
          .to('.foot-line',{scaleX:1,duration:1.5,ease:'none'},0);
        gsap.fromTo('.panorama',{xPercent:0},{xPercent:-50,duration:28,ease:'none',repeat:-1});

      });
      return ()=>mm.revert();
    },root);
    return ()=>{ctx.revert();media.removeEventListener('change',onChange);document.removeEventListener('visibilitychange',onVisibility);};
  },[]);
  const [pastIntro,setPastIntro]=useState(false);
  useLayoutEffect(()=>{const trigger=ScrollTrigger.create({trigger:".journey",start:"bottom top",onToggle:s=>setPastIntro(s.isActive),end:"max"});return ()=>trigger.kill()},[]);
  const away=about||chapter!=="intro"||pastIntro;
  useLayoutEffect(()=>{
    gsap.getTweensOf('.panorama').forEach(t=>t.paused(away||paused||!visible||reduced));
  },[away,paused,reduced,visible]);
  const pages=[['intro','Intro'],['why','Why me'],['about','About'],['projects','Projects'],['skills','Skills'],['career','Journey'],['recognition','Recognition'],['contact','Contact']];
  const navigate=(destination:string)=>{
    const journey=root.current!.querySelector<HTMLElement>('.journey')!;
    const target=document.getElementById(destination);
    const distance=journey.offsetHeight-innerHeight;
    const y=destination==='intro'?0:destination==='why'&&!reduced?distance*.36:destination==='about'&&!reduced?distance:target?window.scrollY+target.getBoundingClientRect().top:0;
    window.scrollTo({top:y,behavior:reduced?'instant':'smooth'});
    history.replaceState(null,'','#'+destination);
  };
  useLayoutEffect(()=>{if(location.hash&&location.hash!=='#intro'){const timer=setTimeout(()=>navigate(location.hash.slice(1)),150);return()=>clearTimeout(timer)}},[reduced]);
  return <main ref={root} className={about?'in-about':chapter==='why'?'in-expertise':''}>
    <a href="#about" className="skip" onClick={e=>{e.preventDefault();navigate('about')}}>Skip to About</a>
    <header><a href="#intro" onClick={e=>{e.preventDefault();navigate('intro')}} className="brand">Maroua El Messari<span>.</span></a>
      <nav aria-label="Portfolio sections">{pages.map(([d,label])=><a href={'#'+d} key={d} onClick={e=>{e.preventDefault();navigate(d)}}>{label}</a>)}</nav>
      <a className="gh" href="https://github.com/AOURAM">GitHub ↗</a></header>
    <div className="journey"><div className="stage">
      <div className="wash"/>
      <div className="cinema"><div className="panorama">{[0,1].map(copy=><div className="strip" key={copy} aria-hidden={copy===1}>
        <figure className="film film-a"><div className="glass"><img src="/media/huaxia-landing.jpg" alt={copy?'':'Huaxia AI Platform live landing page'}/></div><figcaption>Huaxia AI Platform <small>Completed</small></figcaption></figure>
        <figure className="film film-b"><div className="glass"><img src="/media/fri.png" alt={copy?'':'Financial Risk Intelligence dashboard screenshot'}/></div><figcaption>Financial Risk Intelligence <small>In development</small></figcaption></figure>
      </div>)}</div></div>
      <div className="gateway" ><div className="gate-left"/><div className="gate-right"/><span className="gate-caption">About</span><section id="why" className="why-content" inert={!reduced&&chapter!=="why"}><p className="eyebrow"><i/> Why me</p><h2>From data to <em>decisions.</em></h2><p>I approach problems from both a data and a software engineering perspective. I am interested not only in what data can reveal, but also in building the systems that collect, process and transform it into useful information.</p><div className="why-triad">{focusAreas.map(area=><div key={area.title}><i className="why-line"/><span>{area.title}</span><p>{area.text}</p></div>)}</div><small>Scroll to open the doorway</small></section></div>
      <div className="niche" aria-hidden="true"/>
      <img className="portrait" src="/media/portrait.png" alt="Maroua El Messari in a blue blazer" fetchPriority="high"/>
      <section className="intro" id="intro" inert={!reduced&&chapter!=="intro"}><p className="eyebrow"><i/> Maroua El Messari</p><h1 id="intro-title" tabIndex={-1}><span className="reveal"><span>Data &amp;</span></span><span className="reveal"><span><em>software.</em></span></span></h1><p className="lede hero-subtitle">Computer Science graduate focused on data analytics, data engineering and Python backend development.</p><p className="hero-description">I build data-driven solutions, connecting reliable data, meaningful analysis and functional software to solve real-world problems.</p><div className="hero-actions"><a className="action primary-action" href="#projects" onClick={e=>{e.preventDefault();navigate('projects')}}>Explore my work <span>↓</span></a><a className="action" href="#about" onClick={e=>{e.preventDefault();navigate('about')}}>About me <span>↓</span></a></div></section>
      <section className="about-copy" id="about" inert={!about&&!reduced}><p className="eyebrow"><i/> About me</p><h2 id="about-title" tabIndex={-1}>Maroua<br/><em>El Messari.</em></h2><div className="about-paragraphs"><p>I'm a Computer Science graduate from Hubei University of Technology in Wuhan, China. My academic journey and international experience have shaped my curiosity, adaptability and analytical approach to problem-solving.</p><p>My interests lie at the intersection of data analytics, data engineering and software development. I enjoy understanding how systems work, transforming complex information into structured data and developing practical solutions that make technology more useful and accessible.</p><p>Through my projects, I continue to strengthen my technical foundations while exploring real-world applications of data, backend engineering and intelligent systems.</p></div><dl className="profile-details">{profile.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>
      <footer><span>{chapter==='about'?'About':chapter==='why'?'Why me':'Introduction'}</span><b><i className="foot-line"/></b><button aria-pressed={paused} hidden={reduced||away} onClick={()=>setPaused(!paused)}>{paused?'▶ Play previews':'Ⅱ Pause previews'}</button></footer>
    </div></div>
    <FinalSections reduced={reduced}/>
  </main>;
}
createRoot(document.getElementById('root')!).render(<Portfolio/>);
