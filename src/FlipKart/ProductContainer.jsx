import React, { useEffect, useRef, useState } from 'react'
import Products from './Products'
import axios from 'axios';
// import {data} from "./productsData.js"
const ProductContainer = () => {
  // UseRef hook
  let myInpVal = useRef();
  const [inpVal, setinpVal] = useState("");
  const [intialProductList, setIntialProductList] = useState([]);
  const [productList, setProductList] = useState([]);
  // fetch Api
  const getProduct = async () => {
    // fetch("https://dummyjson.com/products",)
    //   .then((res) => res.json())
    //   .then((data) =>{
    //      setProductList(data.products);
    //      setIntialProductList(data.products)
    //   });

     let {data} = await axios.get("https://dummyjson.com/products");
      setIntialProductList(data.products);
      setProductList(data.products);
  };

 // useEffect

      useEffect(()=>{
        getProduct()
      },[])

  const handleBtn = () => {
    // let updatedList =   data.filter(
    //     (elm) => elm.title.toLowerCase().includes(inpVal.toLowerCase())
    //   );
    //   setProductList(updatedList)
    //   setinpVal("")
    console.log(myInpVal.current.value);

    let updatedList = intialProductList.filter((elm) =>
      elm.title.toLowerCase().includes(myInpVal.current.value.toLowerCase())
    );
    setProductList(updatedList);
    myInpVal.current.value = "";
  };
  return (
    <div className="container">
      <div className="my-2">
        {/* <input type="text" value={inpVal} onChange={(e) => setinpVal(e.target.value)} /> */}
        <input type="text" id="main" ref={myInpVal} />
        <button className="btn btn-success mx-2" onClick={handleBtn}>
          Search
        </button>
      </div>
      <div className="row">
        {productList.map((elm, ind) => (
          <Products elm={elm} key={ind} />
        ))}
      </div>
    </div>
  );
}

export default ProductContainer