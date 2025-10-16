import React from 'react'

const Card = ({ elm: { imgAdd, age, name, des,colr } }) => {
  // const {imgAdd,name,age,des} = props
  return (
    <>
      <div className="col-md-3">
        <div class="card text-center">
          <img src={imgAdd} class="card-img-top" alt="..." />
          <div class="card-body">
            <h5 class={`card-title text-${colr} `}>{name}</h5>
            <h6 class="card-title">Age :{age}</h6>
            <p class="card-text">{des}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Card