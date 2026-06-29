import React from 'react'
import { fetchPhotos, fetchVideos } from './api/mediaApi'
import SearchBar from './components/SearchBar';
import Tabs from './components/Tabs';
import ResultGrid from './components/ResultGrid';

const App = () => {

  async function getPhotos(){
    const data = await fetchPhotos('cat');
    console.log(data.results);
  }

  return (
    <div className='w-full bg-gray-950 text-white'>
      <SearchBar />
      <Tabs />
      <ResultGrid />
    </div>
  )
}

export default App