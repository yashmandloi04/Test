import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div className='navbar'>
      <div className="logo">Logo</div>
      <ul className="list">
        <li><NavLink to="/home">Home</NavLink></li>
        <li><NavLink to="/add">Add</NavLink></li>
        <li><NavLink to="/logout">Logout</NavLink></li>
      </ul>
    </div>
  )
}

export default Header