'use client';
import SmoothScroll from '@/components/SmoothScroll';
import SvgSymbols from '@/components/SvgSymbols';
import Navbar from '@/components/Navbar';
import VimeoHero from '@/components/VimeoHero';
import HorizontalWords from '@/components/HorizontalWords';
import MotionCards from '@/components/MotionCards';
import ServiceCards from '@/components/ServiceCards';
import DoubleMarquee from '@/components/DoubleMarquee';
import Footer from '@/components/Footer';








export default function Home(){
  return(<>

  <SvgSymbols />
  <SmoothScroll />
  <header className='main-header'>
    <Navbar />
    <VimeoHero />
    
     
    
  </header>
  
  
   <HorizontalWords />
   <div className='content-section motion-cards-wrapper'> <MotionCards /></div>
  
  <div className='content-section service-cards-wrapper'>
  <ServiceCards />
  </div>
  <section className=''> <DoubleMarquee /></section>
  
  <footer className='main-footer'>
    <Footer />
  </footer>
  
  </>)
}