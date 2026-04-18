import { useState } from 'react'
import './App.css'
import Header from './components/header/Header.jsx'
import SectionMain from './components/mainsection/SectionMain.jsx'
import Footer from './components/foooter/Footer.jsx'
import Image1 from '/images/Image1.png'
import Image2 from '/images/Image2.png'
import Image3 from '/images/image3.png'
import Image4 from '/images/Image4.png'
import Image5 from '/images/Image5.png'
import Image6 from '/images/Image6.png'
import Icon from '/images/Icon1.png'



const navItems=["Home" ,"About"]

const heroValue={
  title:"Stories and interviews",
  discription :"Subscribe to learn about new product features, the latest in technology, solutions, and updates.",
  buttText:"Subscribe"
}
const cardValue=[
  {
    img:Image1,
    author:"Alec Whitten • 1 Jan 2023",
    heading:"Bill Walsh leadership lessons",
    icon:Icon,
    supporting:"Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?",
    
  },
  {
    img:Image2,
    author:"Demi WIlkinson • 1 Jan 2023",
    heading:"PM mental models",
    supporting:"Mental models are simple expressions of complex processes or relationships.",
    icon:Icon
  },
  {
    img:Image3,
    author:"Candice Wu • 1 Jan 2023",
    heading:"What is Wireframing?",
    supporting:"Introduction to Wireframing and its Principles. Learn from the best in the industry.",
    icon:Icon
  },
  {
    img:Image4,
    author:"Natali Craig • 1 Jan 2023",
    heading:"How collaboration makes us better designers",
    supporting:"Collaboration can make our teams stronger, and our individual designs better.",
    icon:Icon
  },
  {
    img:Image5,
    author:"Drew Cano • 1 Jan 2023",
    heading:"How collaboration makes us better designers",
    supporting:"JavaScript frameworks make development easy with extensive features and functionalities.",
    icon:Icon
  },
  {
    img:Image6,
    author:"Orlando Diggs • 1 Jan 2023",
    heading:"Podcast: Creating a better CX Community",
    supporting:"Starting a community doesn’t need to be complicated, but how do you get started?",
    icon:Icon
  }
]

function App() {
  return (
    <>
    <Header items={navItems} hero={heroValue}/>
    <SectionMain card={cardValue}/>
    < Footer/>

    </>
     )
}

export default App
