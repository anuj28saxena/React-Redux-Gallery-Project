import React, { useState } from 'react'
import { useDispatch } from 'react-redux' 
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {

const [text, setText] = useState('')

const dispatch = useDispatch()

const submitHandler = (e) => {
     e.preventDefault();
     console.log('formsubmitted');
     
     dispatch(setQuery(text));
     setText('')
}

return (
    <div>
          <form onSubmit={submitHandler} className='flex p-10 gap-5 bg-gray-900' >
               <input required type="text" value={text} className='w-full border-2 px-4 py-2 text-xl rounded outline-none' placeholder='Search Anything....'  onChange={ (e)=>{setText(e.target.value)} }  />
               <button className='min-w-fit active:scale-95 border-2 px-4 py-2 text-xl rounded outline-none cursor-pointer' >Search Kar</button>
          </form>
    </div>
  )
}

export default SearchBar