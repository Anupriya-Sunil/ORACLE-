import React from 'react'
import { Route } from 'react-router'
import { Routes } from 'react-router'
import Dashboard from '../Guest/Pages/Dashboard/Dashboard'
import Login from '../Guest/Pages/Login/Login'
const GuestRouter = () => {
  return (
      <div>
          <Routes>
              
              <Route path="Login" element={<Login />} />
              <Route path="" element={<Dashboard />} />
          </Routes>
      </div>
          
  )
}

export default GuestRouter