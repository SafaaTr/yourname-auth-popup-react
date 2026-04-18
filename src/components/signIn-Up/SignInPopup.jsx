import React from 'react'
// import SignIn from './SignIn'
 import './Sign.css'

function SignInPopup({onClose , onSwitch}) {
  return (
    <>
      <div className='overly' onClick={onClose}>
        <div className='popup' onClick={(e)=>{e.stopPropagation()}}>
          <div className="sign">
            <h1>Sign In</h1>
            <p>Enter your email and password to sign in !</p>
            <form action=""  onSubmit={(event)=>{event.preventDefault()}} >
                <input type="email" name="email" id="email" placeholder='Enter your email' />
                <input type="password" name="password" id="password" placeholder='Enter your Password' />
                <button type='submit' >Sign In</button>
            </form>
            <p className='sign-up' >Don't have an account? <span onClick={onSwitch}>Sign Up</span></p>
          </div>
        </div>
      </div>
     
    </>
   
  )
}

export default SignInPopup

/*===============================
stopPropagation()
 =============بتممنع انتقال الحدث للاب لو ماحطيتا اي ضغطة داخل البوب رح يتسكر لي؟ 
 لانو الحدث عم ينتقل للاب يلي هوي overly=================
 ++++++++ توضع للابن 
 =========================================*/