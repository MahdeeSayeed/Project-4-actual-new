import { createSlice } from '@reduxjs/toolkit'


const initialState={
  value: [],
   Cart: localStorage.getItem('CartPages') ? JSON.parse(localStorage.getItem('cart')) : [],
}


export const ProductSlice = createSlice({
  name: 'value',
  initialState,
    

    reducers:{


      ProductReducer: (state,action) => {
           
            state.value= action.payload
        },

      CateogoryReducer: (state,action) => {
           
            state.value= action.payload
        },

        CartReducer: (state,action)=>{
          state.Cart= [...state.Cart,action.payload]
          localStorage.setItem('Cart',JSON.stringify([...state.Cart]))
        },

    }
  
  
  
  
  
  
  },
   
  
)


export const { ProductReducer, CategoryReducer, CartReducer} = ProductSlice.actions

export default ProductSlice.reducer