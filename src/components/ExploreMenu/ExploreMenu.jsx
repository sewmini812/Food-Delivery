import React from 'react'
import './ExploreMenu.css'
import {menu_list} from '../../assets/assets'

const ExploreMenu = ({category,setCategory}) => {


  return (
    <div className="explore-menu" id='explore-menu'>
        <h1>Explore our menu</h1>
        <p className="explore-menu-text">Discover a wide range of delicious meals,carefully crafted to satisfy every craving</p>
        <div className="explore-menu-list">
            {menu_list.map((iteam,index)=>{
                return (
                    <div onClick={()=>setCategory(prev=>prev===iteam.menu_name?"All":iteam.menu_name)} key={index}className="explore-menu-list-iteam">
                        <img className={category===iteam.menu_name?"active":""} src={iteam.menu_image} alt=''/>
                        <p>{iteam.menu_name}</p>

                    </div>
                )
                
             })}
              </div>
              <hr />
             
    </div>
 )
}

export default ExploreMenu