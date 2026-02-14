import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Fooder from './components/Fooder/Fooder'
import LoginPopup from './components/LoinPopup/LoginPopup'

const App = () => {
const [showLogin,setShowLogin] = useState(false)

  return (
    <>
    {showLogin?<LoginPopup/>:<></> }

      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/order' element={<PlaceOrder />} />
        </Routes>
      </div>
      <Fooder />

    </>

  )
}

export default App