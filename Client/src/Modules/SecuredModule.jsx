import React from 'react'
import Header from '../Components/Header'
import { Outlet, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

const SecuredModule = () => {
  const navigate = useNavigate();
  useEffect(()=>{
    if(!localStorage.getItem("access-admin")){
      navigate('/');
    }
  }, [])
  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}

export default SecuredModule