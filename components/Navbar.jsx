'use client';
import { useEffect} from "react";
import { gsap } from "gsap";
import {WIGGLE_CONFIG} from '@/lib/data';

function initWiggle(element,intensity){
  const target =element.querySelector('[data-wiggle-target]')  || element;
  gsap.set(target,{transformOrigin:'center center'});
  let tween;
  const onEnter =()=>{
    tween = gsap.to(target, {rotation:intensity , duration: 0.17, repeat: -1, yoyo:true, ease:"step(1)"})
  };
  const onLeave= ()=>{
    if(tween){
      tween.kill();
      gsap.to(target,{rotation:0, duration:0.3, ease:'power2.out'

      })
    }

  }

  element.addEventListener('mouseenter', onEnter);
   element.addEventListener('mouseleave', onLeave);

   return()=>{
     element.removeEventListener('mouseenter', onEnter)
      element.removeEventListener('mouseleave', onLeave)
   }
}


export default function Navbar(){
  useEffect(()=>{
    const navbar = document.querySelector('.navbar');
    const contentSection = document.querySelector('.content-section');
    const footerEl = document.querySelector('.main-footer');

  if(navbar)
   { navbar.classList.add('on-dark'); navbar.classList.remove('on-light')};
  const updateNavbarColor=()=>{
if (!navbar || !contentSection || !footerEl)return;
const scrollPos = window.scrollY +  navbar.offsetHeight/2;
const contentTop= contentSection.getBoundingClientRect().top +window.scrollY;

const showReelSection = document.querySelector('#showreel-section');
const showreelTop = showReelSection? showReelSection.getBoundingClientRect().top + window.scrollY: Infinity;

const horizontalSection = document.querySelector(
  '.horizontal-words-section'
);

const horizontalTop =
  horizontalSection?.getBoundingClientRect().top + window.scrollY ?? Infinity;

const serviveCardsSection = document.querySelector('.service-cards-section');
const serviceCardsTop = serviveCardsSection ? serviveCardsSection.getBoundingClientRect().top + window.scrollY : Infinity;
const doubleMarquee = document.querySelector('.double-marquee');
const doubleMarqueeTop= doubleMarquee ? doubleMarquee.getBoundingClientRect().top + window.scrollY: Infinity; 
const footerTop = footerEl.getBoundingClientRect().top +window.scrollY;

if(scrollPos >= footerTop){
  navbar.classList.add('on-dark');
  navbar.classList.remove('on-light');
} else if (scrollPos >= horizontalTop) {
  navbar.classList.add('on-light');
  navbar.classList.remove('on-dark');


} else if (scrollPos>= doubleMarqueeTop){
  navbar.classList.add('on-light');
  navbar.classList.remove('on-dark');

} else if (scrollPos>= serviceCardsTop){
  navbar.classList.add('on-light');
  navbar.classList.remove('on-dark');
} else if (scrollPos >= showreelTop){
  navbar.classList.add('on-dark');
  navbar.classList.remove('on-light');
}else if (scrollPos>= contentTop){
  navbar.classList.add('on-light');
  navbar.classList.remove('on-dark');

}else {
  navbar.classList.add('on-dark');
  navbar.classList.remove('on-light');
}
  };

  window.addEventListener('scroll',updateNavbarColor);
  updateNavbarColor();

  const cleanups =[];
  const logoTruus = document.querySelector('.logo-truus');
  if(logoTruus) cleanups.push(initWiggle(logoTruus , WIGGLE_CONFIG.email.logoTruus));

    const overlay = document.querySelector('.nav-overlay');
    if(overlay){
      gsap.set(overlay, {opacity:0, visibility: 'hidden'});

    }
    const showOverLay= ()=>{
      if(overlay){
          gsap.set(overlay, {opacity:0, visibility: 'visible'});
            gsap.to(overlay, {opacity:1,  duration:0.35 , ease:"power4.out"});

           }
    };
    const hideOverLay=()=>{
      if (overlay){
          gsap.to(overlay, {opacity:0, duration:0.3, ease:'power2.in', onComplete:()=>gsap.set(overlay, {visibility:'hidden'}) });

      }
    };
    const navLeft= document.querySelector('.nav-left');
        const workBox= document.querySelector('.nav-work-box');
    const workBlob= document.querySelector('.nav-bar__work-blob-svg');
    if(navLeft && workBox && workBlob){
      const workInner= workBox.querySelector('.nav-popout-inner');
      const workItems= workInner ? Array.from(workInner.children) : [];
      gsap.set(workBox, {visibility:'visible', scale:1, opacity:1});
      const boxRect = workBox.getBoundingClientRect();
      const blobRect = workBlob.getBoundingClientRect();
      const originX = (blobRect.left + blobRect.width/2) -boxRect.left;
      const originY = (blobRect.top + blobRect.height/2) -boxRect.top;
      const workOrigin = `${originX}px ${originY}px`
       gsap.set(workBox, {
        visibility:'hidden',
        scale: 0,
        opacity: 0,
        transformOrigin: workOrigin

       });
       gsap.set(workItems, {y:10, opacity: 0});
       gsap.set(workBlob,{ transformOrigin: 'center center'});

       const onEnterLeft=()=>{
        gsap.killTweensOf(workBox);
        gsap.killTweensOf(workItems);
        gsap.killTweensOf(workBlob);
        showOverLay();

        gsap.to(workBlob,{
          rotation: '+=360', duration: 0.7, ease:"power3.inOut"     });
          gsap.set(workBox,{visibility: 'visible'});
          gsap.fromTo(workBox,{
            scale:0, opacity: 0 
           } ,{
            scale:1, opacity:1, duration:0.8, ease:"expo.out" 
           });
           gsap.to(workItems,{
            y:0, opacity:1, duration:0.45, stagger:0.06, ease: "power3.out", delay :0.18
           });
       };

         const onLeaveLeft=()=>{
        gsap.killTweensOf(workBox);
        gsap.killTweensOf(workItems);
        gsap.killTweensOf(workBlob);
        hideOverLay();

        gsap.to(workBlob,{
          rotation:0, duration: 0.5, ease:'power2.out'     });


        gsap.to(workItems,{
          y:10, opacity:0, duration:0.25,  ease:'power2.out' });

           gsap.to(workBox, {scale:0, opacity:0, duration:0.3,ease:'expo.in' ,delay:0.05, onComplete:()=>{gsap.set(workBox,{visibility:'hidden'})}});
       };

       navLeft.addEventListener('mouseenter', onEnterLeft);
       navLeft.addEventListener('mouseleave', onLeaveLeft);
       cleanups.push(()=>{
        navLeft.removeEventListener('mouseenter', onEnterLeft);
         navLeft.removeEventListener('mouseleave', onLeaveLeft);
       });

    }

  return ()=>{
    window.removeEventListener('scroll', updateNavbarColor);
    cleanups.forEach(fn => fn && fn());
  };

  },[])
  return(<>
<div className="nav-overlay"></div>


  <nav className="navbar">
    <div className="nav-left"  style={{cursor:"url('/assets/Cursor SVG/cursor-pointer.svg') 12 12, pointer"}}>
    <div className="nav-hover-trigger">
      <div className="logo-work-container">
        <img src="/assets/Navbar SVG/nav-work-blob.svg" width ="60"  height="55" className="nav-bar__work-blob-svg " aria-hidden="true" alt="" />
      <span className="logo-work-text">work</span>
      </div>
      
   
   <div className="nav-popout nav-work-box">
    <div className="nav-popout-inner">
      <div className="nav-work-item">
        <div className="nav-work-item__img-wrap">
          <img src="https://images.unsplash.com/photo-1698750932627-365930e8df7e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG5hcnV0b3xlbnwwfHwwfHx8MA%3D%3D" loading="eager" className="nav-work-item__img" alt="" />
        </div>
         <div className="nav-work-item__text">
          <span className="nav-work-badge badge-maroon">naruto</span>
          <h4 className="nav-work-title">games are something your kids love</h4>
        </div> 
      </div>
       <div className="nav-work-item">
        <div className="nav-work-item__img-wrap">
          <img src="https://plus.unsplash.com/premium_photo-1661883809211-eb59f508b3d9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2F0ZXIlMjBmYWxsfGVufDB8fDB8fHww" loading="eager" className="nav-work-item__img" alt="" />
        </div>
         <div className="nav-work-item__text">
          <span className="nav-work-badge badge-pink">flow</span>
          <h4 className="nav-work-title"> we create content for your accounts </h4>
        </div> 
      </div>
       <div className="nav-work-item">
        <div className="nav-work-item__img-wrap">
          <img src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3R1ZGlvfGVufDB8fDB8fHww" loading="eager" className="nav-work-item__img" alt="" />
        </div>
         <div className="nav-work-item__text">
          <span className="nav-work-badge badge-pink">leena studio</span>
          <h4 className="nav-work-title">picture and videos for your happy memories</h4>
        </div> 


      </div>


     <div><a href="#" className="nav-work-btn"> <span className="nav-work-btn__text">all our works</span></a></div>

    </div>

   </div>

</div>
    </div>
    






    <div className="nav-center"  style={{cursor:"url('/assets/Cursor SVG/cursor-pointer.svg') 12 12, pointer"}}> <div className="logo-truus" role="img" aria-label="Truus" style={{cursor:"url('/assets/Cursor SVG/cursor-pointer.svg') 12 12, pointer"}} /></div>


     <div className="nav-right"  style={{cursor:"url('/assets/Cursor SVG/cursor-pointer.svg') 12 12, pointer"}}>
    <div className="nav-hover-trigger">
      <div className="logo-whatsapp">
      <div className="nav-bar__whatsapp-svg" role="img" aria-label="WhatsApp" />
      
      </div>
   
  

   </div>


    </div>
    



  </nav>

</>)
}