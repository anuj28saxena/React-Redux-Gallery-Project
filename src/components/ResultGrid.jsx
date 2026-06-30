import React, { useEffect } from 'react'
import { fetchPhotos,fetchVideos } from '../api/mediaApi'
import { setQuery, setLoading, setResults, setError } from '../redux/features/searchSlice'
import { useDispatch, useSelector } from 'react-redux'
import ResultCard from './ResultCard'


const ResultGrid = () => {

     const dispatch = useDispatch()     

     const { query, activeTab, loading, results, error } = useSelector((store)=>store.search)

     useEffect(()=>{

          const getData = async () => {

              try {
                    dispatch(setLoading())
                    let data = []
                    if(activeTab == 'photos'){
                         let res = await fetchPhotos(query)
                         data = res.results.map((item,idx)=>({
                              id:item.id,
                              type: 'photo',
                              title: item.alt_description,
                              thumbnail: item.urls.thumb ,
                              src: item.urls.small ,
                              url: item.links.html
                         }))

                         console.log(res.results);
                         


                    }
                    if(activeTab == 'videos'){
                         let res = await fetchVideos(query)
                         data = res.videos.map((item,idx)=>({
                              id:item.id,
                              type: 'video',
                              title: item.user.name || 'video' ,
                              thumbnail: item.image ,
                              src: item.video_files[0].link  ,
                              url: item.url     
                         }))
                    }
                    
                    dispatch(setResults(data))
               
              } catch (error) {
                    dispatch(setError(error))
              }
               
          }
     
          getData()
     },[query,activeTab])

     if(error) return <h1 className='text-2xl text-center transition'>Error in Loading the required Search query</h1>
     if(loading) return <h1 className='text-2xl text-center transition'>Loading.......</h1>

     return (
       <div className='flex w-full flex-wrap justify-start gap-5 overflow-auto py-5 px-10'>
          { results.map((item,idx)=> {
               return <div className='w-[calc(20%-20px*4/5)] aspect-square' key={idx}>
                              <ResultCard item={item} />
                    </div> 

          }) }
       </div>
     )
}

export default ResultGrid