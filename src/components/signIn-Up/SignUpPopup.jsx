import React from 'react'
import './Sign.css'
// import SignUp from './SignUp'

function SignUpPopup({onClose ,onSwitch}) {
  return (
    <div className='overly' onClick={onClose}>
      <div className="popup" onClick={(e)=>{e.stopPropagation()}}>
        <div className='sign sign-upp'>
          <h1>Sign Up</h1>
          <p>Enter your email and username , password to sign up!</p>
          <form onSubmit={(event)=>{event.preventDefault()}}>
              <input type="text" placeholder='Enter your username' />
              <input type="email" name="email" id="email" placeholder='Enter your email'/>
              <input type="password" name="password" id="password" placeholder='Enter your password' />
              <button type='submit'>Sign Up</button>
          </form>
          <p className='sign-up' >Have an account? <span onClick={onSwitch}>Log in</span></p>
          
        </div>
      </div>
    </div>
  )
}

export default SignUpPopup