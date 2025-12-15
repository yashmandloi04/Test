import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { NavLink, useNavigate, useParams } from 'react-router-dom'
import { API_PATH, API_URL } from '../Helpers/Path';
import { useState } from 'react';

const Detail = () => {
  const params = useParams();
  useEffect(() => {
    getProductDetails();
  }, [])
  let [proDetail, setProDetail] = useState({});
  const navigate = useNavigate();
  const getProductDetails = async () => {
    let response = await axios.get(`${API_URL}/products/${params.id}`);
    console.log(response.data)
    setProDetail(response.data[0]);
  }
  const deleteHandler = async(proId)=>{
    let text = "Do you want to delete "+ proDetail.name;
    if(confirm(text) == true){
      let response = await axios.delete(`${API_URL}/products/${proId}`);
      if(response.status == 200){
        alert("Product Deleted.");
        navigate("/home");
      }
    }
  }
  return (
    <div className='container'>
      <div style={{padding: "20px"}}>
        <div className='title'>Details Page</div>
        <div className='details'>
          <div>{proDetail.name}</div>
          <div>{proDetail.category}</div>
          <div>{proDetail.price}</div>
          <div>{proDetail.inStock ? "Yes" : "No"}</div>
        </div>
        <div className='btn'><NavLink className={"edit-btn"} to={`/edit/${proDetail._id}`}>Edit</NavLink></div>
        <div className='btn'><button onClick={()=>{deleteHandler(proDetail._id)}} className={"delete-btn"} >Delete</button></div>
      </div>
      <div>
        <img src={`${API_PATH}/${proDetail.image}`} alt="" />
      </div>
    </div>
  )
}

export default Detail