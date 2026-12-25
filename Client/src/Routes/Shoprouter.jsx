import React from 'react'
import { Route, Routes } from 'react-router'
import EditProfile from '../Shop/Pages/Editprofile/Editprofile'   
import MyProfile from '../Shop/Pages/Myprofile/Myprofile' 
import Shopproduct from '../Shop/Pages/Shopproduct/Shopproduct'
import Stock from '../Shop/Pages/Stock/Stock'
import Customer from '../Shop/Pages/Customer/Customer'
import Changepassword from '../Shop/Pages/Changepassword/Changepassword'
import Dashboard from '../Shop/Pages/Dashboard/Dashboard'
import Products from '../Shop/Pages/Products/Products'
import Cart from '../Shop/Pages/Cart/Cart'
import Bills from '../Shop/Pages/Bills/Bills'
import Complaint from '../Shop/Pages/Compliant/Complaint'
import Booking from '../Shop/Pages/Bookings/Booking'
const Shoprouter = () => {
  return (
    <div>
      <Routes>
         <Route path="*" element={< Dashboard />} />
        <Route path="EditProfile" element={< EditProfile />} />
        <Route path="MyProfile" element={<MyProfile />} />
        <Route path="Shopproduct" element={<Shopproduct />} />
        <Route path="Stock/:id" element={<Stock />} />
        <Route path="Complaint" element={<Complaint />} />
        <Route path="Customer" element={<Customer />} />
        <Route path="Changepassword" element={<Changepassword />} />
        <Route path="Products/:id" element={<Products />} />
        <Route path="Cart/:id" element={<Cart />} />
        <Route path="Bills/:id" element={<Bills />} />
        <Route path="Booking" element={<Booking />} />
      </Routes>
    </div>
  )
}

export default Shoprouter