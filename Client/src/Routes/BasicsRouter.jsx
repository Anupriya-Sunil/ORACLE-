import React from 'react'

import { Routes } from 'react-router'
import { Route } from 'react-router'
import UseStateHook from '../Basics/UseStateHook/UseStateHook'
import Counter from '../Basics/UseStateHook/counter'
import Register from '../Basics/UseStateHook/Register'
import UseEffectHook from '../Basics/UseEffectHook/UseEffectHook'
import UserReg from '../Basics/UseEffectHook/UserReg'
const BasicsRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="UsestateHook" element={<UseStateHook />} />
        <Route path="Counter" element={<Counter />} />
        <Route path="Register" element={<Register />} />
        <Route path="UseEffectHook" element={<UseEffectHook />} />
        <Route path="UserReg" element={<UserReg />} />
      </Routes>
    </div>
  )
}

export default BasicsRouter