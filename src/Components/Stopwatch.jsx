import { useRef, useState } from "react";

export default function Stopwatch() {
    const [time,setTime] = useState(null);
    const [now,setNow] = useState(null)

    const intercalRef = useRef(null);
    const handleStart = () => {
        setNow(Date.now());
        setTime(Date.now());
        intercalRef.current=setInterval(() => {
            setTime(Date.now());
    
        }, 10);
    }

    const handleStop = () =>{
        clearInterval(intercalRef.current)
        console.log("stop");
        
    };

    const handleReset = () =>{
        handleStop();
        setTime(null);
        setNow(null);

    }
    
    var timeinms= (time - now)/1000;



  return (
    <>
    <h1>StopWatch</h1>
      <div id="stopwatch">
        
        <h1>{timeinms.toFixed(3)} </h1>

        <div>
          <button onClick={handleStart}>Start </button>
          <button onClick={handleStop}> Stop </button>
          <button onClick={handleReset}>Reset</button>
        </div>
      </div>
    </>
  );
}
