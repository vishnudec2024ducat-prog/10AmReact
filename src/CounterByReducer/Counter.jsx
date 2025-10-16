import React, { useContext } from 'react'
import AllProvider from './AllProvider';
import { DataProvider } from '../store/Store';

const Counter = () => { 
     const {state,dispatch} =    useContext(DataProvider)
    const {count,method} = state
    return (
      <div className="container">
        <div className="row">
          <div className="col-md-6 mx-auto text-center border">
            <h1>
              <span className="text-warning">Counter</span>App
            </h1>
            <h1>Method: {method}</h1>
            <h1>Count: {count}</h1>
            <div>
              <button
                className="btn btn-success"
                onClick={() => dispatch({ type: "increment" })}
              >
                Inc
              </button>
              <button
                className="btn btn-danger mx-2"
                onClick={() => dispatch({ type: "decrement" })}
              >
                Dec
              </button>
              <button
                className="btn btn-warning mx-2"
                onClick={() => dispatch({ type: "reset" })}
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    );
}

export default Counter