import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'



const Fooder = () => {
  return (
    <div className='fooder' id='fooder'>
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.logo} alt=''/>
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Odio reprehenderit repellendus assumenda! Eius non a voluptates consequatur, dolores explicabo itaque libero asperiores temporibus laboriosam. Aspernatur accusamus ullam harum debitis voluptatem.</p>
          <div className="footer-social-ican">
            <img src={assets.facebook_icon}alt='' />
             <img src={assets.twitter_icon}alt='' />
              <img src={assets.linkedin_icon}alt='' />

          </div>
        </div>
         <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>

         </div>
      
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+94 077734####</li>
            <li>delivary@gmail.com</li>
          </ul>
</div>

        </div>
        <hr />
        <p className='footer-copyright'> copyright 2024 | delivery.com - All Right Reserved</p>
       

    </div>
  )
}

export default Fooder