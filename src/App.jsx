import { useEffect, useState } from 'react'
import './App.css'

function hourToDeg (hr) {
  // takes 360 deg = 12 hour
  // 30 deg = 1 hour
  return hr > 20 ? (hr - 12) * 30 : hr * 30;
}

function minutesToDeg (min) {
  // 360 deg = 60 minutes
  // 6 deg = 1 minutes
  return min * 6;
}

function secondsToDeg (sec) {
  // 360 deg = 60 seconds
  // 6 deg = 1 second
  return sec * 6;
}

function App() {
  let date = new Date();
  const [hour, setHour] = useState(date.getHours());
  const [minutes, setMinutes] = useState(date.getMinutes());
  const [seconds, setSeconds] = useState(date.getSeconds());

  useEffect(() => {
    const timer = setInterval(() => {
      date = new Date();

      setHour(date.getHours());
      setMinutes(date.getMinutes());
      setSeconds(date.getSeconds());
    }, 1000);

    console.log(`Time: ${hour}:${minutes}:${seconds}`);
    return () => clearInterval(timer);
  });

  

  return (
    <div className='container'>
      <h1>{`${hour - 12}:${minutes}:${seconds}`} {hour > 12 ? "pm" : "am"}</h1>

      <div className='circle'>
        <div className='hand-hour' style={{transform: `translateX(-50%) rotate(${hourToDeg(hour)}deg)`}}></div>
        <div className='hand-minutes' style={{transform: `translateX(-50%) rotate(${minutesToDeg(minutes)}deg)`}}></div>
        <div className='hand-seconds' style={{transform: `translateX(-50%) rotate(${secondsToDeg(seconds)}deg)`}}></div>
      </div>
    </div>
  );
}

export default App
