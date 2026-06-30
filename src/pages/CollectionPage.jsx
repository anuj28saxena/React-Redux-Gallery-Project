import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'

const CollectionPage = () => {

  const collection = useSelector(state => state.collection.items)

  const dispatch = useDispatch()

  const clearCollectionFnc = () => {
     dispatch(clearCollection())
  }

  return (

    <div className='overflow-auto py-5 px-10'>
       {collection.length>0 ? <div className='flex justify-between py-5'>
          <h2 className='text-2xl'>Your Collection</h2>
          <button onClick={()=>{
            clearCollectionFnc()
          }} className='active:scale-95 transition cursor-pointer bg-red-600 text-white font-medium px-4 py-2 rounded'>Clear Collection</button>
        </div> :  <h2 className='text-2xl text-center'>Collection is Empty</h2> }
        
      <div className='flex w-full flex-wrap justify-start gap-5 '> 
        {collection.map((item, idx)=>{
          return <div className='w-[calc(20%-20px*4/5)] aspect-square' key={idx}>
            <CollectionCard item={item}/>
          </div>
        })}
      </div>
     
    </div>
  )
}

export default CollectionPage