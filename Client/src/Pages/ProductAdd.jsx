import { useFormik } from 'formik';
import React from 'react'
import { useState } from 'react';
import { API_URL } from '../Helpers/Path';
import axios from 'axios';
import { useRef } from 'react';
import ProductAddSchema from '../Schema/ProductAddValidation';

const ProductAdd = () => {
  let [iniVal, setInival] = useState({
    name: "",
    category: "",
    price: "",
    inStock: "",
    image: null
  })
  let imgField = useRef();
  const ProductAddFrm = useFormik({
    validationSchema: ProductAddSchema,
    initialValues: iniVal,
    onSubmit: async (frmData) => {
      let image = imgField.current.files[0];
      let form = new FormData();
      if (image) {
        form.append("image", image);
      } else {
        form.append("image", frmData.image);
      }
      form.append("name", frmData.name);
      form.append("price", frmData.price);
      form.append("inStock", frmData.inStock);
      form.append("category", frmData.category);
      let response = await axios.post(`${API_URL}/products`, form, {
        headers: {
          Authorization: localStorage.getItem("access-admin")
        }
      });
      if (response.status == 201) {
        alert("Product added succesfully!");
        setInival({
          name: "",
          category: "",
          price: "",
          inStock: "",
          image: null
        })
      }
    }
  })
  return (
    <form className='form' onSubmit={ProductAddFrm.handleSubmit}>
      <h2>Product Add Form</h2>
      <div>
        <label htmlFor="">Name</label>
        <input type="text" name='name' onChange={ProductAddFrm.handleChange} />
        {ProductAddFrm.errors.name && ProductAddFrm.touched.name && <small className='err1'>{ProductAddFrm.errors.name}</small>}
      </div>
      <div>
        <label htmlFor="">Category</label>
        <input type="text" name='category' onChange={ProductAddFrm.handleChange} />
        {ProductAddFrm.errors.category && ProductAddFrm.touched.category && <small className='err1'>{ProductAddFrm.errors.category}</small>}
      </div>
      <div>
        <label htmlFor="">Price</label>
        <input type="number" name='price' onChange={ProductAddFrm.handleChange} />
        {ProductAddFrm.errors.price && ProductAddFrm.touched.price && <small className='err1'>{ProductAddFrm.errors.price}</small>}
      </div>
      <div>
        <label htmlFor="">Yes</label>
        <input type="radio" name='inStock' onChange={ProductAddFrm.handleChange} value="true" />
        <label htmlFor="">No</label>
        <input type="radio" name='inStock' onChange={ProductAddFrm.handleChange} value="false" />
        {ProductAddFrm.errors.inStock && ProductAddFrm.touched.inStock && <small className='err1'>{ProductAddFrm.errors.inStock}</small>}
      </div>
      
      <div>
        <label htmlFor="file">Image</label>
        <input type="file" id='file' ref={imgField} onChange={ProductAddFrm.handleChange} />
      </div>

      <button type='submit'>Add</button>
    </form>
  )
}

export default ProductAdd