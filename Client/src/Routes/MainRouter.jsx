import React from 'react'
import { Route } from 'react-router'
import { Routes } from 'react-router'
// import UseStateHook from '../Basics/UseStateHook/UseStateHook'

import Shophomepage from '../Shop/Hompages/Shophomepage'
import GuestHomepage from '../Guest/Homepage/GuestHomepage'
import AdminHomepage from '../Admin/Homepage/AdminHomepage'
// import HomePage from '../Basics/HomePage/HomePage'

const MainRouter = () => {
    return (
        <div>
            <Routes>
                {/* <Route path="Basics/*" element={<HomePage />} /> */}
                <Route path="Admin/*" element={<AdminHomepage />} />
                <Route path="Shop/*" element={<Shophomepage />} />
                <Route path="/*" element={<GuestHomepage />} />
            </Routes>
        </div>
    )
}

export default MainRouter