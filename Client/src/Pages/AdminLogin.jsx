import React from 'react'
import { useState } from 'react'
import { useFormik } from 'formik'
import axios from 'axios'
import { API_URL } from '../Helpers/Path'
import { useNavigate } from 'react-router-dom'
import AdminLoginSchema from '../Schema/AdminLoginSchema'
// , {
//         Authorization: {
//           bearer: token
//         }
//       }
const AdminLogin = () => {
  let [iniVal, setiniVal] = useState({
    email: "",
    password: ""
  })
  const navigate = useNavigate();
  const AdminLoginFrm = useFormik({
    validationSchema: AdminLoginSchema,
    initialValues: iniVal,
    onSubmit: async(frmData) => {
      let response = await axios.post(`${API_URL}/adminAuth`, frmData)
      console.log(response);
      if(response.data.message == "Success"){
        localStorage.setItem("access-admin", response.data.token);
        navigate('/home');
      }
    }
  })
  return (
    <>
      <form className='form' onSubmit={AdminLoginFrm.handleSubmit}>
        <h2>Admin Login</h2>
        <div>
          <label htmlFor="">Email</label>
          <input type="text" name='email' onChange={AdminLoginFrm.handleChange} />
          {AdminLoginFrm.errors.email && AdminLoginFrm.touched.email && <small className='err1'>{AdminLoginFrm.errors.email}</small>}
        </div>
        <div>
          <label htmlFor="">Password</label>
          <input type="password" name='password' onChange={AdminLoginFrm.handleChange} />
          {AdminLoginFrm.errors.password && AdminLoginFrm.touched.password && <small className='err1'>{AdminLoginFrm.errors.password}</small>}
        </div>
        <button type='submit'>Login</button>
      </form>
    </>
  )
}

export default AdminLogin