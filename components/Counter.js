

/* SET UP A NEW REACT COMPONENT & INITIALIZE STATE USING USESTATE: */ 
import React, { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const btn = { padding: "6px 10px", border: "1px solid #ccc", borderRadius: 4, cursor: "pointer" };

  return (
    <div style={{ marginTop: 20,}}>
      <p style={{marginLeft: 30,}}>You clicked {count} times</p>
      {/* ADD BUTTONS TO INCREMENT AND DECREMENT COUNT: */}
      <button style={btn} onClick={() => setCount(count + 1)}>Increment</button>
      <span style={{ display: "inline-block", width: 8 }} />
      <button style={btn} onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}
