// import { useEffect, useRef, useState } from "react";

import { useRef, useState } from "react";

// function Timer() {
//   const [seconds, setSeconds] = useState(0);
//   const [running, setRunning] = useState(false);

//   var innt = useRef(null);
//   useEffect(() => {  

//          if(running){
//           innt.current = setInterval(() => {
//              setSeconds((prev) => prev + 1 );
//             }, 1000);
//         }
//         return ()=>clearInterval(innt.current)
//     },[running]);


//   return (
//     <>
//       <h2>{seconds} sec</h2>
//         <button onClick={()=> setRunning(true)}>Start</button>
//         <button onClick={()=> setRunning(false)}>Stop</button>
//       <button onClick={() => setSeconds(0)}>Reset</button>
//     </>
//   );
// }


function Timer() {
 
      const [count , setCount]=useState(0)
      const increment = useRef(0)
  
      function handleincrement () {
        setCount(count + 1)
        increment.current++;

        console.log("State:",count)
        console.log("Ref:",increment.current)
      }

  return (
      <div>
        Count:{count}
        <button onClick={handleincrement}>Increment</button>
       </div>

  );
}



export default Timer;