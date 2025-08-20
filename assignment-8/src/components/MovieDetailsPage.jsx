import React from 'react'
import '../App.css'
import '../assets/style.css'

import { useNavigate, useParams } from 'react-router-dom';
import movies from '../data/movies';


export const MovieDetailsPage = () => {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === parseInt(id));
  const navigate = useNavigate();

  return (
    <div>
      <div className='movie-details'>
      <img src={movie.image} alt={movie.name} height={300} style={{marginLeft: '150px'}}/>
      <h3>{movie.name}</h3>
      <p>{movie.description}</p>
      <button onClick={() => navigate('/booking/${movie.id}')} style={{marginLeft:'200px'}}>Book Seat</button>
    </div>
    </div>
  )
}
