import React from 'react'
import NavBar from './navBar'
import Hero from './Hero'
import '../header/Header.css'



const Header = ({items ,hero}) => {
  return (
   <header>
        <NavBar items={items} />
        <Hero hero={hero}/>
   </header>
  )
}

export default Header