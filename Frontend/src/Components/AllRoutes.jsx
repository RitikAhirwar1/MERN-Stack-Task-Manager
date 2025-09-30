import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import Home from './Form'
import Login from '../Pages/Login'
import Hero from '../Pages/Hero'


const AllRoutes = () => {
  return (
    <div>

        <Routes>
            <Route path='/' element={<Hero/>} />
            <Route path='/login' element={<Login/>} />
            <Route path='/register' element={<Login/>} />
        </Routes>
    </div>
  )
}

export default AllRoutes