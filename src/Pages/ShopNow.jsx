import React, { useEffect, useState } from 'react'
import axios from "axios";
import Card from '../Components/Card';
import BreadCrumbs from '../Components/BreadCrumbs';
import { Pagination, Skeleton } from 'antd';
import Paginate from '../Components/Paginate';
import Categories from '../Components/Categories';
import { Container } from '../Components/Container';
import Item from 'antd/es/list/Item';
import { useDispatch } from 'react-redux';
import { ProductReducer, ProductSlice } from '../Slice/ProductSlice';
const ShopNow = (price,) => {

    const [Products, setProducts] = useState([])
    const [category, setCategory] = useState([])
    const [Loading, setLoading] = useState(false)
    const [value, setvalue] = useState(6)
     const dispatch = useDispatch()
  
  
  
     async function  getdata(){

      await  axios.get('https://dummyjson.com/products')
      .then((data)=>{
      
        setProducts(data.data.products)
        dispatch(ProductReducer(data.data.products))
        setLoading(true)

  

    })
  



}



 useEffect(()=>{

      getdata()



      
 },[Products])
 
 useEffect(()=>{

  const uniqueCategory=[...new Set(Products.map((item)=> item.category))]
 
   console.log(uniqueCategory)
   setCategory(uniqueCategory)

 


 },[Products])
 
 const handleFilterItem=(item)=>{

   const filterCategory= Products.filter((category)=>item.cateogory== item)


     console.log(filterCategory)
 }
 const handleClick= (item)=>{

    const FilterItem= Products.filter((Categoryitem)=>Categoryitemitem.category==item)


        dispatch(CategoryReducer(filterCategory))
 }

  const handleValue= (e)=>{

 
     setvalue(e.target.value)


  }



    return (
   
   <Container>
   
   <div>

   

   <div className='py-40 flex justify-between flex-wrap -mt-14' >
   
   <div>

   <BreadCrumbs/>
    <div className='flex justify-between gap-186'>
   <div>
    <h1 className='w-37 font-bold text-20px mb-3.75 mr-29 gap-y-3'><br/>Shop By Category</h1>
      </div>
   
   
   
    <select  onChange={handleValue}>
        <p>Show</p>
        <option value='6'>6</option>
        <option value='9'>9</option>
        <option value='10'>12</option>
    </select>
  </div>
 
 
 
 
 <div className='flex'>
 
    <ul className=' flex-col gap-4'>
     
     <li className='capitalize cursor-pointer 'onClick={()=> dispatch(ProductReducer(Products))} key='all' >All Products</li>
    
      {

      category.map((item,idx)=>{
           
        return <li className='capitalize cursor-pointer'onClick={()=>handleFilterItem(item)} key={idx} >{item}</li>
       

      })



      }

    </ul>
   </div>
 
 </div>
 
 
 
 
 
 
 
 
 
 </div>
   <div className='gap-10 flex flex-row flex-wrap mb-4 justify-between ml-27 -mt-67'>
 
 
 
    {

    








         Products.map((item,idx)=>{

           return(
  
   
            
             <Card className='w-23 gap-y-2 '
            
           key={idx}
         imgSRC={item.thumbnail}
         title={item.title}
            price={item.price}
            discountprice={Math.round(item.price-item.discountPercentage*item.price/100)}
            review={item.reviews.lenght}
            percentage= '40'
            rating={item.rating}
         />

           )

          })
 
         
         
         
         
         
        }


        {

           Loading ?

           <Paginate itemsPerPage={8}/>
   
           :
 
            <>
            <Skeleton/>
            <Skeleton/>
            <Skeleton/>
            <Skeleton/>
            <Skeleton/>
            <Skeleton/>

            
            </> 








         
        }

        
    </div>
 
   </div>
</Container>


    
  )
}

export default ShopNow