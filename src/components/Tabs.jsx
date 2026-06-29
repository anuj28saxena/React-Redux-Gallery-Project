import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {

     const tabs = ['photos','videos']

     const dispatch = useDispatch()

     const activeTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex gap-5 p-10'>
          {tabs.map((tab,idx)=>{
               return (
               
               <button 
                    className={` ${(activeTab == tab ? 'bg-blue-700' : 'bg-gray-600' )}    active:scale-95 transition cursor-pointer px-5 py-2 uppercase rounded`}
                    key={idx}
                    onClick={()=>{
                    dispatch(setActiveTabs(tab)) 
                    }}
               >
                    {tab}
               </button>

               )
          })}
    </div>
  )
}

export default Tabs