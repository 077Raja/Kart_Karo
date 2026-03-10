import React, { useState } from 'react'
import './Home.css'
import Header from '../../component/Header/Header'
import ExplorMenu from '../../component/ExplorMenu/ExplorMenu'
import FoodDisplay from '../../component/FoodDisplay/FoodDisplay'
import AppDownload from '../../component/AppDownload/AppDownload'

const Home = () => {
    const [category,setCategory] = useState("All")
  return (
    <div>
      <Header/>
      <ExplorMenu category={category} setCategory={setCategory}/>
      <FoodDisplay category={category}/>
      <AppDownload/>
    </div>
  )
}

export default Home