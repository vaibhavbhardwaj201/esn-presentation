import React from 'react';


const Section = ({ id, children, className = '' }) => (
  <section
    id={id}
    className={`h-screen flex flex-col justify-center items-center px-4 ${className}`}
    style={{ scrollSnapAlign: 'start' }}
  >
    {children}
  </section>
);

export default Section;
