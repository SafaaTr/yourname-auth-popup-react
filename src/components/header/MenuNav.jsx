import React, { useState } from 'react'
import ButtonSignIn from './buttonSignIn'

function MenuNav({items}) {
    const[showMenu , setShowMenu]=useState(false)
  return (
    <div className="menu-nav">
          
        <div className='icon-list' onClick={()=>{setShowMenu(!showMenu)}}>
                <i className="fa-solid fa-bars" ></i>
               
                <ul className={showMenu ? "saide-menu active" : "saide-menu"}>
                
                   <li><h1>Your Name</h1></li>
                    { items.map((item) =>{
                    return <li className='link-menu'>{item}</li>
                    })}
                    <li className='menu-button'
                       onClick={(e) => {
                             e.stopPropagation()
                        }}>
                        <ButtonSignIn/>
                    </li>
                </ul>
                
                
        </div>
    </div>
   
  )
}

export default MenuNav
