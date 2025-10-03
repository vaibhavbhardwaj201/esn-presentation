import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Section from './Section';
gsap.registerPlugin(ScrollTrigger);

const skills = [
  { title: 'Website Fixes', icon: '🛠️', desc: 'Quick bug fixes, updates, and improvements.' },
  { title: 'Papaya Setup', icon: '🍍', desc: 'Smooth onboarding and Papaya management.' },
  { title: 'IT Tools', icon: '💻', desc: 'Efficient tools for ESN operations.' },
  { title: 'Design', icon: '🎨', desc: 'Modern, eye-catching visuals and graphics.' },
];

const Skills = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.from(cardsRef.current, {
      y: 60,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: 'bounce.out',
      scrollTrigger: {
        trigger: cardsRef.current[0],
        start: 'top 80%',
      },
    });
  }, []);

  return (
    <Section id="skills" className="bg-background">
      <h2 className="text-3xl font-bold mb-8 text-accent-blue">What I Can Do</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
        {skills.map((skill, i) => (
          <div
            key={skill.title}
            ref={el => (cardsRef.current[i] = el)}
            className="bg-zinc-800 rounded-xl shadow-card p-8 flex flex-col items-center text-center"
          >
            <span className="text-4xl mb-4">{skill.icon}</span>
            <h3 className="text-xl font-semibold mb-2 text-accent-green">{skill.title}</h3>
            <p className="text-base text-zinc-200">{skill.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
