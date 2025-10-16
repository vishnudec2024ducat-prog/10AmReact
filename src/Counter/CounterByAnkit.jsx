import React, { useState } from "react";
const Hooks = () => {
  const [count, setCount] = useState(0);
  function inc() {
    if (count < 10) {
      setCount(count + 1);
    }
  }
  function des() {
    if (count > 0) {
      setCount(count - 1);
    }
  }
  function res() {
    setCount(0);
  }
  return (
    <div id="parents">
      <h2>Count: {count}</h2>
      <button id="use" onClick={inc}>
        Inc
      </button>
      <button id="use2" onClick={des}>
        des
      </button>
      <button id="use3" onClick={res}>
        RESET
      </button>
    </div>
  );
};

export default Hooks;
