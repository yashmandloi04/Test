import axios from 'axios';
import { useFormik } from 'formik';
import React from 'react'
import { useState } from 'react';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { API_PATH, API_URL } from '../Helpers/Path';
import ProductAddSchema from '../Schema/ProductAddValidation';

const Edit = () => {
  let [iniVal, setInival] = useState({});
    useEffect(()=>{
      getProductDetails();
    }, []);
    const params = useParams();
  const getProductDetails = async () => {
    let response = await axios.get(`${API_URL}/products/${params.id}`);
    setInival(response.data[0]);
  }

let imgField = useRef();
  const ProductEditFrm = useFormik({
    validationSchema: ProductAddSchema,
    initialValues: {
      name: iniVal.name || "",
      category: iniVal.category || "",
      price: iniVal.price || "",
      inStock: iniVal.inStock || "",
      image: iniVal.image || ""
    },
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
      let response = await axios.put(`${API_URL}/products/${params.id}`, form);
      if (response.status == 201) {
        alert("Product Edited succesfully!");
        setInival({
          name: "",
          category: "",
          price: "",
          inStock: "",
          image: null
        })
      }
    },
    enableReinitialize: true
  })

  return (
     <form className='form' onSubmit={ProductEditFrm.handleSubmit}>
      <h2>Product Edit Form</h2>
      <div>
        <label htmlFor="">Name</label>
        <input type="text" name='name' value={ProductEditFrm.values.name} onChange={ProductEditFrm.handleChange} />
        {ProductEditFrm.errors.name && ProductEditFrm.touched.name && <small className='err1'>{ProductEditFrm.errors.name}</small>}
      </div>
      <div>
        <label htmlFor="">Category</label>
        <input type="text" name='category'  value={ProductEditFrm.values.category} onChange={ProductEditFrm.handleChange} />
        {ProductEditFrm.errors.category && ProductEditFrm.touched.category && <small className='err1'>{ProductEditFrm.errors.category}</small>}
      </div>
      <div>
        <label htmlFor="">Price</label>
        <input type="number" name='price'  value={ProductEditFrm.values.price} onChange={ProductEditFrm.handleChange} />
        {ProductEditFrm.errors.price && ProductEditFrm.touched.price && <small className='err1'>{ProductEditFrm.errors.price}</small>}
      </div>
      <div>
        <label htmlFor="">Yes</label>
        <input type="radio" name='inStock' onChange={ProductEditFrm.handleChange} value="true" />
        <label htmlFor="">No</label>
        <input type="radio" name='inStock'  onChange={ProductEditFrm.handleChange} value="false"/>
        {ProductEditFrm.errors.inStock && ProductEditFrm.touched.inStock && <small className='err1'>{ProductEditFrm.errors.inStock}</small>}
      </div>
      <div>
        <label htmlFor="file">Image</label>
        <img style={{width: "50px"}} src={`${API_PATH}/${iniVal.image}`} alt="" />
        <input type="file" id='file' ref={imgField} onChange={ProductEditFrm.handleChange} />
      </div>
      <button type='submit'>Edit</button>
    </form>
  )
}

export default Edit