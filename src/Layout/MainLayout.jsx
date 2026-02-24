import React from 'react'
import NavBar from '../Components/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'
import { useState } from 'react'


const MainLayout = () => {
  const [search, setSearch] = useState("");
  return (
    <div>
      <NavBar search={search} setSearch={setSearch}/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default MainLayout
