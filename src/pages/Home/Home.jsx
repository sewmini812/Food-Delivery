import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Heder/Header'
import ExploreMenu from '../../components/exploreMenu/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import AppDowlord from '../../components/AppDowlord/AppDowlord'



function Home() {

  const[category,setCategory] = useState("All")
  
  return (
    <div>
     
      
    <Header/>
    <ExploreMenu category={category}setCategory={setCategory}/>
    <FoodDisplay category={category}/>
    <AppDowlord/>
      
      </div>
  )
}

export default Home