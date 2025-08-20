import React from 'react'
import movies from '../data/movies'
import { Link } from 'react-router-dom'
import '../assets/style.css'
import '../App.css'

export const MovieListPage = () => {
  return (
    <>
    {/* <div className='movie-container'> */}
    <h1 style={{textAlign:'center'}}>Movies Now 🎬</h1>
    <div className='movie-grid'>
      {movies.map((movie, index) => (
        <div key={index} className="movie-card">
          <Link to={`/movie/${movie.id}`}>
          <img src={movie.image} alt={movie.name} height={300} />
          <h3>{movie.name}</h3 >
          </Link>
        </div>
      ))}
    </div>
    {/* </div> */}
    </>
  )
}
