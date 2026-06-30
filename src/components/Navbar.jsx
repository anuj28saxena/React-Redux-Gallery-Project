import React from 'react'
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <div>
       <div className='px-10 flex justify-between items-center gap-5 py-6 bg-blue-900 '>
    
      <h2 className='text-2xl font-semibold'>
         <Link className='text-2xl font-semibold' to='/'>Media Search</Link>
      </h2>
      
      <div className='gap-5 flex items-center text-xl'>
        <Link className='text-black font-medium bg-white rounded px-4 py-2' to='/'>Search</Link>
        <Link className='text-black bg-white font-medium rounded px-4 py-2' to="/collection" >Collection</Link>
      </div>

     </div>
    </div>
  )
}

export default Navbar