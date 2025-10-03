import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const bringText = [
  { text: 'Reliable & organized', icon: '⚡' },
  { text: 'Experience with big projects', icon: '🚀' },
  { text: 'Creative problem solver', icon: '💡' },
  { text: 'Team collaboration', icon: '🤝' },
];

const WhatIBring = () => {
  const containerRef = useRef();
  const titleRef = useRef();
  const textRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Make sure elements are initially visible
      gsap.set(titleRef.current, { opacity: 1, y: 0 });
      gsap.set(textRefs.current, { opacity: 1, scale: 1, rotation: 0 });

      gsap.fromTo(titleRef.current,
        { opacity: 0.5, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      gsap.fromTo(textRefs.current,
        { opacity: 0.5, scale: 0.9, rotation: -3 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom right, #6366f1, #9333ea)', padding: '1rem', scrollSnapAlign: 'start' }}>
      <div style={{ textAlign: 'center', maxWidth: '64rem', width: '100%' }}>
        <h2 ref={titleRef} style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '3rem', opacity: 1 }}>What I Bring to the Team</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>
          {bringText.map((item, i) => (
            <div
              key={item.text}
              ref={el => (textRefs.current[i] = el)}
              style={{ 
                background: 'rgba(255,255,255,0.9)', 
                borderRadius: '16px', 
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', 
                padding: '2rem', 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '1rem',
                opacity: 1,
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
              }}
            >
              <span style={{ fontSize: '3rem' }}>{item.icon}</span>
              <span style={{ fontSize: '1.25rem', fontWeight: '600', color: '#374151', textAlign: 'center' }}>
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIBring;
