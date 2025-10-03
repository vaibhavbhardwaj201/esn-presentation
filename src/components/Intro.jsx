
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Intro = () => {
  const containerRef = useRef();
  const nameRef = useRef();
  const roleRef = useRef();

  useEffect(() => {
    // Simple fade in animation without ScrollTrigger for the first section
    const ctx = gsap.context(() => {
      gsap.fromTo([nameRef.current, roleRef.current], 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          stagger: 0.3,
          ease: 'power2.out',
          delay: 0.2 // Small delay to ensure elements are ready
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '1rem',
      background: 'linear-gradient(to bottom right, #3b82f6, #8b5cf6)',
      scrollSnapAlign: 'start'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 ref={nameRef} style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          color: 'white', 
          marginBottom: '1rem', 
          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
          opacity: 1 // Ensure it's visible by default
        }}>
          Vaibhav Bhardwaj
        </h1>
        <h2 ref={roleRef} style={{ 
          fontSize: '1.5rem', 
          fontWeight: '500', 
          color: 'rgba(255,255,255,0.9)',
          opacity: 1 // Ensure it's visible by default
        }}>
          Candidate for IT Coordinator at ESN Vilnius Tech
        </h2>
      </div>
    </section>
  );
};

export default Intro;
