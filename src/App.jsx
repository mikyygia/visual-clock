import { useState } from 'react'
import './App.css'

function hourToDeg (hr) {
  // 30 deg = 1hr
  return hr * 30;
}

function minutesToDeg (min) {
  // 0.5 deg = 1min
  return 0.5 * min;
}

function App() {
  const [hour, setHour] = useState(0);
  const [minutes, setMinutes] = useState(0.0);

  

  return (
    <div className='container'>

      <div className='circle'>
        <div className='hand-hour' style={{transform: `translate(-50% , -100%) rotate(${hourToDeg(hour)}deg)`}}></div>
        <div className='hand-minutes'></div>
        <div className='hand-seconds'></div>
      </div>
    </div>
  );
}

export default App
