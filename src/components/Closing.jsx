import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const motivational = 'Vote for me as IT Coordinator!';

function useTypewriter(text, speed = 100) {
  const [displayed, setDisplayed] = useState('');
  const [started, setStarted] = useState(false);
  
  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i === text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed, started]);
  
  return { displayed, start: () => setStarted(true), reset: () => setStarted(false) };
}

const Closing = () => {
  const containerRef = useRef();
  const titleRef = useRef();
  const btnRef = useRef();
  const { displayed: typewriterText, start: startTypewriter, reset: resetTypewriter } = useTypewriter(motivational, 80);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Set initial visible state
      gsap.set([titleRef.current, btnRef.current], { opacity: 1 });

      // Create timeline for better control
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
          onEnter: () => {
            startTypewriter();
          },
          onLeave: () => {
            resetTypewriter();
          },
          onEnterBack: () => {
            startTypewriter();
          },
          onLeaveBack: () => {
            resetTypewriter();
          }
        }
      });

      // Title animation
      tl.fromTo(titleRef.current,
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power2.out' }
      );

      // Button animation with delay
      tl.fromTo(btnRef.current,
        { scale: 0, opacity: 0, rotation: 180 },
        { scale: 1, opacity: 1, rotation: 0, duration: 1, ease: 'back.out(1.7)' },
        '+=1.5'
      );
    }, containerRef);

    return () => ctx.revert();
  }, [startTypewriter, resetTypewriter]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section ref={containerRef} style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom right, #fb923c, #ef4444)', padding: '1rem', scrollSnapAlign: 'start' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px' }}>
        <div 
          ref={titleRef} 
          style={{ 
            background: 'rgba(255, 255, 255, 0.15)', 
            backdropFilter: 'blur(10px)', 
            borderRadius: '20px', 
            border: '1px solid rgba(255, 255, 255, 0.2)',
            padding: '2rem 3rem', 
            marginBottom: '3rem',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
            opacity: 1
          }}
        >
          <h2 style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: 'white', 
            textAlign: 'center', 
            minHeight: '120px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            margin: 0,
            textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
          }}>
            {typewriterText}
            <span style={{ marginLeft: '0.5rem', animation: 'pulse 2s infinite' }}>|</span>
          </h2>
        </div>
        <button
          ref={btnRef}
          onClick={scrollToTop}
          style={{ 
            background: 'rgba(255, 255, 255, 0.95)', 
            backdropFilter: 'blur(10px)',
            color: '#ea580c', 
            padding: '1rem 3rem', 
            fontSize: '1.5rem', 
            fontWeight: 'bold', 
            borderRadius: '9999px', 
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', 
            transition: 'all 0.3s ease',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            cursor: 'pointer',
            opacity: 1
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.1)';
            e.target.style.background = 'rgba(255, 247, 237, 0.98)';
            e.target.style.boxShadow = '0 35px 60px -12px rgba(0,0,0,0.35)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.background = 'rgba(255, 255, 255, 0.95)';
            e.target.style.boxShadow = '0 25px 50px -12px rgba(0,0,0,0.25)';
          }}
          onMouseDown={(e) => {
            e.target.style.transform = 'scale(0.95)';
          }}
          onMouseUp={(e) => {
            e.target.style.transform = 'scale(1.1)';
          }}
        >
          🗳️ Vote Vaibhav
        </button>
      </div>
    </section>
  );
};

export default Closing;
