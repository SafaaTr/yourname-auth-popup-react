import React, { useState }  from 'react'
import '../header/Header.css'
import SignInPopup from '../signIn-Up/SignInPopup'
import SignUpPopup from '../signIn-Up/SignUpPopup'

function ButtonSignIn() {
    const[activePopup , setActivePopup]=useState(null)
  return (
    <>
    <div className="button-sign">
      <button onClick={()=>{setActivePopup("signin")}}>Sing In</button>
    </div>
       
        {activePopup === "signin" &&(
            <SignInPopup
                onClose={()=>{setActivePopup(null)}} 
                onSwitch={()=>{setActivePopup("signup")}}
            />
            )}
        {activePopup === "signup" &&(
            <SignUpPopup
                onClose={()=>{setActivePopup(null)}} 
                onSwitch={()=>{setActivePopup("signin")}}
            />
            )}
    </>
    )
}

export default ButtonSignIn
/*
==========
 props=onClose و onSwitch 

 onSwitch  = رح تغير حالة من "signup" الى "signin" او العكس
 */