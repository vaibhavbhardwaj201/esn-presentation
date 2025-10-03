import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaCode, FaLaptopCode } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
  const containerRef = useRef();
  const titleRef = useRef();
  const leftCardRef = useRef();
  const rightCardRef = useRef();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Make sure cards are initially visible
      gsap.set([leftCardRef.current, rightCardRef.current], { opacity: 1, x: 0 });
      
      // Left card - slide in from left
      gsap.fromTo(leftCardRef.current,
        { x: -100, opacity: 0.5 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Right card - slide in from right  
      gsap.fromTo(rightCardRef.current,
        { x: 100, opacity: 0.5 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(to bottom right, #34d399, #3b82f6)', padding: '1rem', scrollSnapAlign: 'start' }}>
      <div style={{ textAlign: 'center', maxWidth: '64rem', width: '100%' }}>
        <h2 ref={titleRef} style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'white', marginBottom: '3rem' }}>About Me</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%' }}>
          <div ref={leftCardRef} style={{ flex: 1, background: 'rgba(255,255,255,0.9)', borderRadius: '12px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 }}>
            <FaCode style={{ fontSize: '3rem', color: '#2563eb', marginBottom: '1rem' }} />
            <p style={{ fontSize: '1.125rem', color: '#374151', textAlign: 'center', lineHeight: '1.75' }}>
              I'm a Software Engineer at Danske Bank, 3rd-year student, with experience in React, .NET, and DevOps.
            </p>
          </div>
          <div ref={rightCardRef} style={{ flex: 1, background: 'rgba(255,255,255,0.9)', borderRadius: '12px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 1 }}>
            <FaLaptopCode style={{ fontSize: '3rem', color: '#059669', marginBottom: '1rem' }} />
            <p style={{ fontSize: '1.125rem', color: '#374151', textAlign: 'center', lineHeight: '1.75' }}>
              Passionate about building modern, reliable, and impactful tech solutions for student communities.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
