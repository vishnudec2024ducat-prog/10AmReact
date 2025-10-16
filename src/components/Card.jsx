import React from 'react'
// import "./Card.css"
import obj from "./Card.module.css"
const Card = () => {
    console.log(obj)
  return (
    <div className={`bg-danger ${obj.main}`}>Card
        <h1>Hello i am Card</h1>
        <h2 className={obj.bgred}>kdjgfksdjfg ijdig dfgid hf CArd hai hum</h2>
        <p className='bg-primary'>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Soluta quisquam iusto ut ipsam praesentium, molestiae illo nostrum voluptates voluptate dolorem saepe esse commodi cupiditate! Dignissimos ratione nostrum perspiciatis in eligendi?
        </p>
    </div>
  )
}

export default Card