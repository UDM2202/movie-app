import { useRef, useEffect, useState } from 'react'
import GlobalApi from '../Services/GlobalApi';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";

const Slider = () => {
  const [movieList, setMovieList] = useState([]);
  const [containerWidth, setContainerWidth] = useState(0);
  const elementRef = useRef();


  const scrollRight = () => {
    if (elementRef.current) {
      const scrollAmount = containerWidth - 110; 
      elementRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  const scrollLeft = () => {
    if (elementRef.current) {
      const scrollAmount = containerWidth - 110;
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

  useEffect(() => {
    getTrendingMovies();
  }, []);

  const getTrendingMovies = () => {
    GlobalApi.getTrendingVideos.then(resp => {
      setMovieList(resp.data.results)
    })
  }

  return (
    <div className="relative"> 
      <HiChevronLeft 
        className='hidden md:block text-white absolute z-10 mx-8 mt-[150px] cursor-pointer text-[30px]' 
        onClick={scrollLeft}
      />
      
      <HiChevronRight 
        className='hidden md:block text-white absolute z-10 mx-8 mt-[150px] cursor-pointer right-0 text-[30px]' 
        onClick={scrollRight}
      />

      <div 
        className='flex overflow-x-auto no-scrollbar w-full px-16 py-4 scroll-smooth'
        ref={elementRef}
      >
        {movieList.map((item, index) => (
          <img 
            key={item.id} 
            src={IMAGE_BASE_URL + item.backdrop_path} 
            alt={item.title || "Movie"} 
            className='min-w-full md:h-[310px] object-cover mr-5 object-top-left rounded-md hover:scale-105 
             hover:border-2 hover:border-gray-400 transition-all duration-200 ease-in-out'
          />
        ))}
      </div>
    </div>
  )
}

export default Slider