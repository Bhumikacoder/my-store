import React from 'react'
import {NavLink} from "react-router-dom"
import { FaHome, FaBox, FaShoppingBag, FaCog } from "react-icons/fa"

const Sidebar = () => {
  return (
    <div className='sidebar'>
        <h2>StyleAura</h2>

        <NavLink to="/dashboard"><FaHome />dashboard </NavLink>
        <NavLink to="/products"><FaBox />Products</NavLink>
        <NavLink to="/orders"><FaShoppingBag />Orders</NavLink>
        <NavLink to="/settings"><FaCog />Settings</NavLink>
    </div>
  )
}

export default Sidebar