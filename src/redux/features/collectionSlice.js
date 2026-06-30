
import { createSlice } from "@reduxjs/toolkit";
import { Slide, toast } from 'react-toastify'; 

const initialState = {
     items : JSON.parse(localStorage.getItem("collection")) || [] 
}

const collectionSlice = createSlice({
     name: 'collection',
     initialState,
     reducers:{
          addCollection:(state,action)=>{

               const alreadyExisted = state.items.find(
                    item => item.id == action.payload.id
               )

               if(!alreadyExisted){
                    state.items.push(action.payload)
                    localStorage.setItem('collection',JSON.stringify(state.items))
               }

          },
          removeCollection:(state,action)=>{
               state.items = state.items.filter(
                    item=> item.id!== action.payload.id
               )
               localStorage.setItem('collection',JSON.stringify(state.items))

          },
          clearCollection:(state,action)=>{
               state.items = []
               localStorage.removeItem('collection')
          },
          addedToast:()=>{
               toast.success('Added to Collection', {
                    position: "top-center",
                    autoClose: 2000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: false,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Slide,
               });
          },
          removeToast:()=>{
               toast.error('Removed from collection', {
                    position: "top-center",
                    autoClose: 2000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: false,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Slide,
               });
          }
     }
})

export const {
     addCollection,
     removeCollection,
     clearCollection,
     addedToast,
     removeToast
} = collectionSlice.actions;

export default collectionSlice.reducer ;