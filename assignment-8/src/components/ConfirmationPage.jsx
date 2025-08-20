import React from 'react'
import '../App.css'
import { Link, useLocation } from 'react-router-dom';
import movies from '../data/movies';

export const ConfirmationPage = () => {

  const { state } = useLocation();
  const bookingId =  Math.floor(Math.random() * 1000000);

  if (!state) {
    return <div>No booking data found</div>;
  }

  const { name, email, mobile, movieId } = state;
  const movie = movies.find((m) => m.id === parseInt(movieId));
  
  return (
    <div >
      <div className="confirmation">
      <h2>Booking Confirmed! ✅</h2>
      <p><strong>Booking ID:</strong> {bookingId}</p>
      {movie && <p><strong>Movie:</strong> {movie.title}</p>}
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Mobile:</strong> {mobile}</p>
      <Link to='/'><button>← Go back to Home Page</button></Link>
    </div>
    </div>
  )
}
