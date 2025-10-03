

import Intro from './components/Intro';
import AboutMe from './components/AboutMe';
import WhatICanDo from './components/WhatICanDo';
import WhatIBring from './components/WhatIBring';
import Closing from './components/Closing';


function App() {
  return (
    <div style={{ 
      height: '100vh', 
      overflowY: 'auto', 
      scrollSnapType: 'y mandatory',
      scrollBehavior: 'smooth'
    }}>
      <div style={{ scrollSnapAlign: 'start' }}><Intro /></div>
      <div style={{ scrollSnapAlign: 'start' }}><AboutMe /></div>
      <div style={{ scrollSnapAlign: 'start' }}><WhatICanDo /></div>
      <div style={{ scrollSnapAlign: 'start' }}><WhatIBring /></div>
      <div style={{ scrollSnapAlign: 'start' }}><Closing /></div>
    </div>
  );
}

export default App;
