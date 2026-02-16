import React from 'react'
import Flex from './Flex'
import { FaStar } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { FaRegEye } from "react-icons/fa";
import { Rate } from 'antd';
import { useNavigate } from "react-router";
import { useDispatch } from 'react-redux'
import { CartReducer } from '../Slice/ProductSlice';
const Card = ({imgSRC,title,discount,price,review,percentage,rating,id,ProductData}) => {
   
  
  
  let navigate = useNavigate();
  
    const dispatch = useDispatch()

      const handleProductDetails=()=>{
    
         navigate(`/ProductDetails/${id}`)
    
        

          localStorage.setItem('CartPages',JSON.stringify(ProductData))
      }
   
        const handleAddCart= ()=>{
         
            dispatch(CartReducer(ProductData))
 
     

        }
  
  
  
  
  
  
  
  
  
  
  
  
  
  return (
    
  
   <>
   <div className='group flex w-67.5'> 
   <div className='relative overflow-hidden'>
     <div>
     <img  className='cursor-pointer' src={imgSRC}alt='console onClick={handleProductDetails} '/>
     <div className='flex justify-between absolute'>
        <h3 className='bg-primary py-1 px-3 rounded-sm text-white top-0 left-0 w-full h-fit p-3'>-{percentage}% </h3>
      <div>
        <CiHeart className='w-6 h-6 rounded-full bg-white flex justify-center items-center'/>
        <FaRegEye className='W-8.5 h-8.5 rounded-full bg-white flex justify-center items-center' />
      </div>
      <div></div>
    
     </div>

     <button onClick={handleAddCart} className='bg-black text-white py-3 absolute -bottom-6 left-0 group-hover:bottom-0 duration-150 ease-linear cursor-pointer'>Add To Cart</button>

     </div>
     <h2 className='font-poppins font-medium'>{title}</h2>

   </div>
     <Flex>
     <h3 className='text-primary'>{discount}</h3>
     <h3 className="line-through">{price}</h3>

     </Flex>
     <div className='flex text-amber-300 mt-10 items-center'>
        {/* <FaStar />
        <FaStar />
        <FaStar />
        <FaStar />
        <FaStar /> */}
        <Rate allowHalf defaultValue={rating} />
     </div>
        <div>
        <h3 className=' flex items-center '>({review})</h3>

        </div>
        
    </div>
   
   
   </>
  )
}

export default Card