
import React from 'react'
import { removeCollection, removeToast } from '../redux/features/collectionSlice'
import { useDispatch } from 'react-redux'

const CollectionCard = ({item}) => {

     const dispatch = useDispatch()

     const removeFromCollection = (item) => {
          dispatch(removeCollection(item))
          dispatch(removeToast())
     }

  return (
     <div className='w-full relative h-full rounded overflow-hidden'>
       <a href={item.url} target='_blank' className='h-full w-full rounded overflow-hidden'>
        {item.type == 'photo' ? <img width={500} height={500} loading='lazy' className='h-full w-full object-cover object-center' src={item.src} alt="" /> : '' }
        {item.type == 'video' ? <video className='h-full w-full object-cover object-center' loop muted src={item.src} autoPlay></video> : '' }
       </a>

      <div id='bottom' className='flex gap-2 flex-row justify-between items-center w-full px-6 py-5 absolute bottom-0 text-white'>
          <h2 className='text-sm font-semibold capitalize'>{item.title}</h2>
          <button onClick={()=>{
            removeFromCollection(item)
          }} className='bg-red-600 active:scale-95 cursor-pointer text-white rounded px-3 py-1.5 font-medium'>Remove</button>
      </div>

    

    </div>
  )
}

export default CollectionCard