import React,{useEffect,useRef} from 'react';

import {skillFamilies} from './content';
const tools=skillFamilies.flatMap((family,index)=>family.tools.map(name=>({name,family:index,category:family.name})));
const clamp=(x:number,a:number,b:number)=>Math.max(a,Math.min(b,x));

export function Bubbles({active,progress,still}:{active:boolean;progress:number;still:boolean}){
  const field=useRef<HTMLDivElement>(null), amount=useRef(progress);
  amount.current=progress;
  useEffect(()=>{
    const el=field.current;
    if(!el)return;
    if(still){
      // Direct touch manipulation without gravity, momentum or autonomous movement.
      const buttons=Array.from(el.querySelectorAll('button'));
      let held:HTMLButtonElement|null=null,x=0,y=0;
      const swap=(a:HTMLButtonElement,b:HTMLButtonElement)=>{
        const order=a.style.order;
        a.style.order=b.style.order;
        b.style.order=order;
      };
      buttons.forEach((node,i)=>node.style.order=String(i));
      const down=(e:PointerEvent)=>{
        if(held||!e.isPrimary||!(e.target instanceof HTMLButtonElement))return;
        held=e.target;x=e.clientX;y=e.clientY;
        held.setPointerCapture(e.pointerId);
      };
      const move=(e:PointerEvent)=>{
        if(held&&e.isPrimary)held.style.transform='translate('+(e.clientX-x)+'px,'+(e.clientY-y)+'px)';
      };
      const reset=()=>{if(held)held.style.transform='';held=null};
      const up=(e:PointerEvent)=>{
        if(!held||!e.isPrimary)return;
        const target=buttons.find(node=>{
          const r=node.getBoundingClientRect();
          return node!==held&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
        });
        if(target)swap(held,target);
        reset();
      };
      const key=(e:KeyboardEvent)=>{
        if(!(e.target instanceof HTMLButtonElement)||!e.key.startsWith('Arrow'))return;
        e.preventDefault();
        const index=Number(e.target.style.order)+(['ArrowUp','ArrowLeft'].includes(e.key)?-1:1);
        const target=buttons.find(b=>Number(b.style.order)===index);
        if(target)swap(e.target,target);
      };
      el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);
      el.addEventListener('pointerup',up);el.addEventListener('lostpointercapture',reset);el.addEventListener('keydown',key);
      return ()=>{
        reset();
        el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);
        el.removeEventListener('pointerup',up);el.removeEventListener('lostpointercapture',reset);el.removeEventListener('keydown',key);
      };
    }
    if(!active)return;
    const nodes=Array.from(el.querySelectorAll('button'));
    let w=el.clientWidth,h=el.clientHeight;
    const columns=()=>w<600?4:8;
    const anchorX=(i:number)=>(i%columns()+.5)*w/columns();
    const bodies=nodes.map((node,i)=>({node,r:node.offsetWidth/2,x:anchorX(i),y:node.offsetWidth/2+Math.floor(i/columns())*h*.16,vx:0,vy:0}));
    let drag=-1,lastX=0,lastY=0,lastT=0,hoverX=-1000,hoverY=-1000,raf=0,previous=0,acc=0;
    const point=(e:PointerEvent)=>{const r=el.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
    const down=(e:PointerEvent)=>{const i=nodes.indexOf(e.target as HTMLButtonElement);if(i<0||drag>=0)return;drag=i;nodes[i].setPointerCapture(e.pointerId);[lastX,lastY]=point(e);lastT=e.timeStamp};
    const move=(e:PointerEvent)=>{const [x,y]=point(e);hoverX=x;hoverY=y;if(drag<0)return;const b=bodies[drag],dt=Math.max(.016,(e.timeStamp-lastT)/1000);b.vx=clamp((x-lastX)/dt,-700,700);b.vy=clamp((y-lastY)/dt,-700,700);b.x+=x-lastX;b.y+=y-lastY;lastX=x;lastY=y;lastT=e.timeStamp};
    const up=()=>{drag=-1;hoverX=-1000;hoverY=-1000};
    const leave=()=>{hoverX=-1000;hoverY=-1000};
    const key=(e:KeyboardEvent)=>{const i=nodes.indexOf(e.target as HTMLButtonElement);if(i<0||!['ArrowUp','ArrowDown','ArrowRight','ArrowLeft',' '].includes(e.key))return;e.preventDefault();const b=bodies[i];b.vx+=e.key==='ArrowLeft'?-210:e.key==='ArrowRight'?210:0;b.vy+=e.key==='ArrowDown'?240:e.key==='ArrowUp'||e.key===' '?-290:0};
    const resize=new ResizeObserver(()=>{w=el.clientWidth;h=el.clientHeight;bodies.forEach(b=>b.r=b.node.offsetWidth/2)});resize.observe(el);
    function step(){
      const dt=1/60;
      for(const [i,b] of bodies.entries()){
        if(i===drag)continue;
        const dx=b.x-hoverX,dy=b.y-hoverY,dist=Math.hypot(dx,dy)||1;
        if(dist>b.r && dist<b.r+48){const push=(b.r+48-dist)*.25;b.vx+=dx/dist*push;b.vy+=dy/dist*push}
        const anchor=anchorX(i)+Math.sin(i+amount.current*5)*w*.025;
        b.vx=((b.vx+(anchor-b.x)*dt*1.2)*.988);b.vy=(b.vy+560*dt)*.998;b.x+=b.vx*dt;b.y+=b.vy*dt;
      }
      for(let iteration=0;iteration<4;iteration++) for(let i=0;i<bodies.length;i++)for(let j=i+1;j<bodies.length;j++){
        const a=bodies[i],b=bodies[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||.01,gap=a.r+b.r+2-d;
        if(gap<=0)continue;const nx=dx/d,ny=dy/d,imp=Math.min(0,(b.vx-a.vx)*nx+(b.vy-a.vy)*ny)*.7;
        if(i!==drag){a.x-=nx*gap*(j===drag?1:.5);a.y-=ny*gap*.5;a.vx+=nx*imp;a.vy+=ny*imp}
        if(j!==drag){b.x+=nx*gap*(i===drag?1:.5);b.y+=ny*gap*.5;b.vx-=nx*imp;b.vy-=ny*imp}
      }
      for(const b of bodies){if(b.x<b.r||b.x>w-b.r)b.vx*=-.58;if(b.y>h-b.r||b.y<b.r)b.vy=Math.abs(b.vy)<20?0:b.vy*-.56;b.x=clamp(b.x,b.r,w-b.r);b.y=clamp(b.y,b.r,h-b.r)}
    }
    function frame(t:number){acc+=Math.min(.05,(t-(previous||t))/1000);previous=t;while(acc>=1/60){step();acc-=1/60}for(const b of bodies)b.node.style.transform='translate('+(b.x-b.r)+'px,'+(b.y-b.r)+'px)';raf=requestAnimationFrame(frame)}
    raf=requestAnimationFrame(frame);el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('lostpointercapture',up);el.addEventListener('pointerleave',leave);el.addEventListener('keydown',key);
    return ()=>{cancelAnimationFrame(raf);resize.disconnect();el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);el.removeEventListener('lostpointercapture',up);el.removeEventListener('pointerleave',leave);el.removeEventListener('keydown',key);nodes.forEach(n=>n.style.removeProperty('transform'))};
  },[active,still]);
  return <div className={'bubble-field'+(still?' still':'')} ref={field}>{tools.map(tool=><button type="button" className={"family-"+tool.family} aria-label={tool.name+", "+tool.category+"; move with arrow keys"} tabIndex={active||still?0:-1} key={tool.name}>{tool.name}</button>)}</div>;
}

