import { useState } from "react";

export default function Timer(){
  const [time, setTime] = useState(10);
  const [isRunning, setRun] = useState(false);

  return (
    <div>
      <section>
        <button onClick={() => {
            setRun(true)
            if(time > 0 && isRunning){
              setTime(time - 1)
            }
          }}>
          Start Countdown
        </button>
        <button onClick={() => {setTime(10)}}>
          Reset Timer
        </button>

        <button onClick={() => {
          setRun(false)
          }}>
          Pause
        </button>

        <p>Time remaining: {time}</p>
        {time === 0 && (<p>Time is up!</p>)}

      </section>
    </div>
  )
}