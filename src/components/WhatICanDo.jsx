import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const points = [
  'Improve and maintain the ESN Vilnius Tech website.',
  'Setup Papaya matching system for mentors & mentees.',
  'Support other board members with IT tasks.',
];

const WhatICanDo = () => {
  const containerRef = useRef();
  const titleRef = useRef();
  const pointRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Make sure elements are initially visible
      gsap.set(titleRef.current, { opacity: 1, y: 0 });
      gsap.set(pointRefs.current, { opacity: 1, x: 0, scale: 1 });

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

      gsap.fromTo(pointRefs.current,
        { opacity: 0.5, x: -30, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.2,
          ease: 'power2.out',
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
    <section ref={containerRef} style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom right, #a855f7, #ec4899)', padding: '1rem', scrollSnapAlign: 'start' }}>
      <div style={{ textAlign: 'center', maxWidth: '48rem', width: '100%' }}>
        <h2 ref={titleRef} style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '3rem', opacity: 1 }}>
          What I Can Do for ESN Vilnius Tech
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>
          {points.map((point, i) => (
            <div
              key={point}
              ref={el => (pointRefs.current[i] = el)}
              style={{ 
                background: 'rgba(255,255,255,0.9)', 
                borderRadius: '12px', 
                boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', 
                padding: '1.5rem', 
                fontSize: '1.125rem', 
                color: '#374151', 
                cursor: 'pointer', 
                borderLeft: '4px solid #a855f7',
                opacity: 1,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.02)';
                e.target.style.background = 'rgba(255,255,255,1)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)';
                e.target.style.background = 'rgba(255,255,255,0.9)';
              }}
            >
              {point}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatICanDo;
