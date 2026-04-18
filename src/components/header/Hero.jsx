import React from 'react'


export const Hero = ({hero}) => {
  return (
    <>
    <div className="hero">
      <div className="content-hero">
          <h1>{hero.title}</h1>
          <p>{hero.discription}</p>
          <form action=""  onSubmit={(event)=>{event.preventDefault()}} >
                <input type="email" name="eamil" id="email" placeholder='Enter your email' />
                <button type='submit' >{hero.buttText}</button>
        </form>
      </div>
    
    </div>
    </>
  )
}
export default Hero 