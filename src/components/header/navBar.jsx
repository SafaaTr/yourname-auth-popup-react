import  React from 'react'
import ButtonSignIn from './buttonSignIn'

import '../header/Header.css'
import MenuNav from './MenuNav'
const NavBar = ({items}) => {
  
  return (
   <nav>
        <div className="link">
            <h1>Your Name</h1>
            <ul>
                    {items.map((item) =>{
                        return <li className={item ==="Home" ?"active" :""}>{item}</li>  
                    })}
            </ul>
            
        </div>
        <MenuNav items={items}/>
        <ButtonSignIn/>
       
   </nav>
  )
}

export default NavBar
