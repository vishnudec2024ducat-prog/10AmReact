import React from "react";
import Card from "./Card";

const BasicCard = () => {
    const info = [
      {
        colr: "danger",
        imgAdd: "1.avif",
        name: "Garima",
        age: "12",
        des: "bahut mehnti ladki hai",
      },
      {
        colr: "success",
        imgAdd: "2.avif",
        name: "Sarita",
        age: "22",
        des: "bahut makkar ladki hai",
      },
      {
        colr: "warning",
        imgAdd: "5.jpg",
        name: "Vineeta",
        age: "19",
        des: "bahut samjhdar",
      },
    ];
  return (
    <div className="container">
      <div className="row">
        {info.map((elm,ind)=><Card elm={elm}/>)}
        
      </div>
    </div>
  );
};

export default BasicCard;
