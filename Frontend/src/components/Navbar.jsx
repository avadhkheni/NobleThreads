import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
    
  return (
 
  
<nav className="navbar">
    <div className="logo">MySite</div>
    <input type="checkbox" id="menu-toggle"/>
    <label  className="menu-icon">&#9776;</label>

    <ul className="nav-links">
        <li><Link to="/#"></Link>Home</li>
        <li><Link  to="/card">Card</Link></li>
        <li><Link  to="/tabs">Tabs</Link></li>
    </ul>
</nav>


  )
}

export default Nav
