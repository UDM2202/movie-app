import axios from "axios";

const movieBaseUrl="https://api.themoviedb.org/3"
const api_key='86ea7d4fa9fb7b6aaa7903abae85b648'
const movieByGenreBaseURL='https://api.themoviedb.org/3/discover/movie?api_key=86ea7d4fa9fb7b6aaa7903abae85b648';

// https://api.themoviedb.org/3/trending/all/day?api_key=86ea7d4fa9fb7b6aaa7903abae85b648
const getTrendingVideos = axios.get(movieBaseUrl+"/trending/all/day?api_key="+api_key);


    const getMovieByGenreId=(id)=>
    axios.get(movieByGenreBaseURL+"&with_genres="+id)

export default{
    getTrendingVideos,
    getMovieByGenreId
}