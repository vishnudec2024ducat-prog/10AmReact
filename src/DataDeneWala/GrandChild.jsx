import React, { useContext } from 'react'
import { DataProvider } from './Store';

const GrandChild = () => {
          let {gold,land} = useContext(DataProvider)
          
  return (
    <div className="border border-danger p-5 text-center">
      <h1>i am GrandChild</h1>
      <h1>i have {land} land </h1>
      <h1>i have {gold} gold</h1>
    </div>
  );
}

export default GrandChild