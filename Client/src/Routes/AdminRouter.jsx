import React from 'react'
import { Route, Routes } from 'react-router'
import Category from '../Admin/pages/category/Category'
import District from '../Admin/pages/District/District'
import Brand from '../Admin/pages/brand/Brand'
import Place from '../Admin/pages/Place/Place'
import Product from '../Admin/pages/product/Product'
import Shop from '../Admin/pages/Shop/Shop'
import Dashboard from '../Admin/pages/Dashboard/Dashboard'
import Viewcomplaint from '../Admin/pages/Viewcomplaint/Viewcomplaint'
import Reply from '../Admin/pages/Reply/Reply'



const AdminRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="*" element={<Dashboard />} />
        <Route path="Category" element={<Category />} />
        <Route path="District" element={<District />} />
        <Route path="Brand" element={<Brand />} />
        <Route path="Place" element={<Place />} />
        <Route path="Product" element={<Product />} />
        <Route path="Shop" element={<Shop />} />
        <Route path="Viewcomplaint" element={<Viewcomplaint />} />
        <Route path="Reply/:id" element={<Reply />} />
      </Routes>
    </div>
  )
}

export default AdminRouter