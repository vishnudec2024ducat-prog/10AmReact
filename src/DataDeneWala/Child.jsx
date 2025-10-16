import React, { useContext } from 'react'
import GrandChild from './GrandChild';
import { DataProvider } from './Store';

const Child = () => {
const {gold}=  useContext(DataProvider)
  return (
    <div className="border border-danger p-5 text-center">
      <h1>Child</h1>
      <h1>i have {gold} gold</h1>
      <GrandChild />
    </div>
  );
}

export default Child