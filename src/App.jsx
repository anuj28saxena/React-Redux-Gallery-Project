import React from 'react'
import HomePage from './pages/HomePage';
import { Routes, Route } from 'react-router-dom';
import CollectionPage from './pages/CollectionPage';
import { ToastContainer } from 'react-toastify';
import Navbar from './components/Navbar';


const App = () => {
  return ( 
    <div className='w-full min-h-screen h-full bg-gray-950 text-white'>

     <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={< CollectionPage />} />
      </Routes>

      <ToastContainer />  

    </div>
  )
}

export default App