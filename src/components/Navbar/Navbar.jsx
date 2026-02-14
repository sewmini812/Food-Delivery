import React, { useState } from 'react'
import './Navbar.css'
import {assets} from '../../assets/assets'
import {Link} from 'react-router-dom';

const Navbar = ({setShowLogin}) => {

    // const [menu,setMenu]=useState("home");
    const [menu,setMenu] = useState("menu");

  return (
    

    <div className="navbar">
        <img src={assets.logo} alt="" className="logo"/>
        <ul className="navbar-menu">
          
            <Link to="/" onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>home</Link>
             <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>menu </a>
            <a href='#app-dowload' onClick={()=>setMenu("mobile-app")}className={menu==="mobile-app"?"active":""}>mobile-app</a>
           <a href='#fooder' onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>contact us</a>
        </ul>
        <div className="navbar-rigt">
        <img src={assets.search_icon} alt=''/>
        <div className="navbar-search-icon">
            <img src={assets.basket_icon} alt=""/>
            <div className="dot"></div>
        </div>
        <button onClick={()=>setShowLogin(true)}>Sign in</button>
        </div>
    </div>
  )
}

export default Navbar