import React from 'react'
import '../mainsection/Card.css'

const Card = ({card}) => {
  return (
    <>
        <div className="cards">
          {card.map((card)=>{
              return <div className="card">
                  <img src={card.img} alt="img" />
                  <p className='date-text'>{card.author}</p>
                  <h2>{card.heading} <img src={card.icon}  alt="icon" className='icon' /></h2>
                  <p>{card. supporting}</p>
              </div>
          })}
        </div>
    </>
  )
}

export default Card