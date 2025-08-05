import React from 'react'
import Nav from './component/Nav'
import { Buttons } from './component/Elements'


const About = () => {
  return (
    <div>
        {/* <Nav /> */}
      This is About Us page.
      <Buttons text="Click Me" onClick={() => alert('Button Clicked!')} />
      <Buttons text="Don't click" onClick={() => alert('Lo kardi na kand')}  className={'bg-blue-500 text-white p-2 m-2 rounded-2x1'}/>

    </div>
  )
}

export default About
