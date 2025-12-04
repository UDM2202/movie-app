import React from 'react'
import { useEffect, useRef, useState } from 'react';
import GlobalApi from '../Services/GlobalApi';
import MovieCard from './MovieCard';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
const MovieList = ({genreId, index_}) => {

      const [movieList,setMovieList] = useState([])
        const [containerWidth, setContainerWidth] = useState(0);
    const elementRef = useRef(null);

    useEffect(()=>{
        getMovieByGenreId();
    },[])


    const getMovieByGenreId = () => {
        GlobalApi.getMovieByGenreId(genreId).then(resp=>{
            setMovieList(resp.data.results)
        })
    }

      const scrollRight = () => {
    if (elementRef.current) {
      const scrollAmount = containerWidth - 50; 
      elementRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  const scrollLeft = () => {
    if (elementRef.current) {
      const scrollAmount = containerWidth - 50;
      elementRef.current.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    }
  }
useEffect(() => {
    const updateContainerWidth = () => {
      if (elementRef.current) {
        setContainerWidth(elementRef.current.clientWidth);
      }
    };


    updateContainerWidth();

    window.addEventListener('resize', updateContainerWidth);

    return () => window.removeEventListener('resize', updateContainerWidth);
  }, []);

  return (
    <div className='relative'>
      <HiChevronLeft
              className='hidden md:block text-white absolute z-10 mx-8 mt-[150px] cursor-pointer left-0 text-[30px]' 
              onClick={scrollLeft}
            /> 
        <HiChevronRight 
            className='hidden md:block text-white absolute z-10 mx-8 mt-[150px] cursor-pointer right-0 text-[30px]' 
            onClick={scrollRight}
          />
    <div
    ref={elementRef} 
    className='flex overflow-x-auto gap-8 no-scrollbar pt-5 px-3 pb-10
    transition-all duration-150 ease-in cursor-pointer scroll-smooth'>
      {movieList.map((item, index) => (
         <MovieCard movie={item}/>
      ))}
    </div>
    
     </div>
  )
}

export default MovieList
