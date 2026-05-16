import { useState } from "react"

export default function TajweeCounter() {
    // const [hover, setHover] = useState(false);
    const counterStyle={
        border:'2px solid green',
        borderRadius:'20px'
    }
      const buttonStyle={
        border:'2px solid blue',
        padding:'20px',
        margin:'20px',
        borderRadius:'20px',
        cursor:'pointer',
        // backgroundColor: hover ? "blue" : "white";
        fontSize:'40px'
    }
    const [count, setCount]=useState(0);
    const handalIncrease=()=>{
        // let newCount= count + 1;
        setCount(count+1);// count++/++count will not work
    }
    const handalDecrease=()=>{
        // let newCount= count + 1;
        setCount(count-1);
    }
      const handalReset=()=>{
        // let newCount= count + 1;
        setCount(0);
    }

    return(

        <div style={counterStyle}>
     {
        count===5 && <p>tajwee 5 complete</p> // You used assignment (=) instead of comparison (===).
    }
 <h1>Count: {count}</h1>
 <button style={buttonStyle} onClick={handalIncrease}>+</button>
 <button style={buttonStyle} onClick={handalDecrease}>-</button>
<button style={buttonStyle} onClick={handalReset}>Reset</button>
        </div>
    )  
}