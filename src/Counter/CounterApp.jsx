import React, { useState } from "react";

const CounterApp = () => {
    let [count,setCount] = useState(0)
    // let count = 0
    const hadleAdd = (msg)=>{
    
    
      
    }

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 mx-auto text-center border">
          <h1>
            <span className="text-warning">Counter</span>App
          </h1>
          <h1>Count: {count}</h1>
          <div>
            <button
              className="btn btn-success"
              onClick={() => count<10?setCount(++count):count}
            >
              Inc
            </button>
            <button
              className="btn btn-danger mx-2"
              onClick={() => count>0?setCount(--count):count}
            >
              Dec
            </button>
            <button
              className="btn btn-warning mx-2"
              onClick={() => setCount(0)}
            >
              Dec
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounterApp;
