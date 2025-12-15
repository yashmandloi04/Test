import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AdminLogin from '../Pages/AdminLogin'
import Home from '../Pages/Home'
import SecuredModule from '../Modules/SecuredModule'
import Detail from '../Pages/Detail'
import Edit from '../Pages/Edit'
import ProductAdd from '../Pages/ProductAdd'
import Logout from '../Pages/Logout'

const AllRoute = () => {
  return (
    <>
      <Routes>
        <Route path='' element={<AdminLogin />} />
        <Route element={<SecuredModule />}>
          <Route path='home' element={<Home />} />
          <Route path='add' element={<ProductAdd />} />
          <Route path='detail/:id' element={<Detail />} />
          <Route path='edit/:id' element={<Edit />} />
          <Route path='logout' element={<Logout />} />
        </Route>
      </Routes>
    </>
  )
}

export default AllRoute