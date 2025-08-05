import React from 'react'
import { Link } from 'react-router'
const Nav = () => {
  return (
    <div>
      <Link to='/' className='pt -2 pb-2 p-3 m-2 bg-green-400 text-white rounded-sm capitalize' >Home</Link>
      <Link to='/about' className='pt -2 pb-2 p-3 m-2 bg-green-400 text-white rounded-sm capitalize' >About</Link>
      <Link  to='/contact' className='pt -2 pb-2 p-3 m-2 bg-green-400 text-white rounded-sm capitalize' >Contact</Link>
     <Link  to='/register' className='pt -2 pb-2 p-3 m-2 bg-green-400 text-white rounded-sm capitalize' >Register</Link>

    </div>
  )
}

export default Nav
