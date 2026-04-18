import React from 'react'
import Card from './Card'
import '../mainsection/SectionMain.css'

const SectionMain = ({card }) => {
  return (
    <>
      <section className="section1">
        <h1>All Blog Posts</h1>
        <div className="container">
          < Card card={card}/>
        </div>
      </section>
    </>
    
  )
}

export default SectionMain