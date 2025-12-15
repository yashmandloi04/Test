import React from 'react'
import Header from '../Components/Header'
import { useEffect } from 'react'
import axios from 'axios';
import { API_PATH, API_URL } from '../Helpers/Path';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';

const Home = () => {
  useEffect(()=>{
    getProducts();
  }, []);
  let [productList, setProductList] = useState([]);
  const getProducts = async()=>{
    let response = await axios.get(`${API_URL}/products`, {
      headers: {
        Authorization: "Bearer"+localStorage.getItem("access-admin")
      }
    });
    setProductList(response.data);
  }
  return (
    <>
      <table className='table'>
        <thead>
          <tr>
            <th>S.No.</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>InStock</th>
            <th>Image</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {
            productList
            ?
            productList.map((item, index)=>
            <tr key={index}>
            <td>{index+1}</td>
            <td>{item.name}</td>
            <td>{item.category}</td>
            <td>{item.price}</td>
            <td>{item.inStock ? "Yes" : "No"}</td>
            <td><img style={{width: "50px"}} src={`${API_PATH}/${item.image}`} alt="" /></td>
            <td><NavLink className={"edit-btn"} to={`/detail/${item._id}` }>Details</NavLink></td>
          </tr>)
          :
          <div>No products found</div>
          }
        </tbody>
      </table>
    </>
  )
}

export default Home