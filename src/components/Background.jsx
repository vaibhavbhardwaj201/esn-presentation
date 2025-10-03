import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Section from './Section';
gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: '2022', text: 'Joined ESN as a volunteer' },
  { year: '2023', text: 'Organized 10+ events' },
  { year: '2024', text: 'Led IT & Design team' },
  { year: '2025', text: 'Running for ESN Board' },
];

const Background = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.from(cardsRef.current, {
      x: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: cardsRef.current[0],
        start: 'top 80%',
      },
    });
  }, []);

  return (
    <Section id="background" className="bg-background">
      <h2 className="text-3xl font-bold mb-8 text-accent-blue">Background</h2>
      <div className="flex flex-col gap-6 w-full max-w-xl">
        {timeline.map((item, i) => (
          <div
            key={item.year}
            ref={el => (cardsRef.current[i] = el)}
            className="bg-zinc-800 rounded-xl shadow-card p-6 flex items-center gap-4"
          >
            <span className="text-accent-green text-2xl font-bold w-20">{item.year}</span>
            <span className="text-lg">{item.text}</span>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Background;
