import { Route, Routes } from 'react-router-dom'
import './App.css'
import { BookingForm } from './components/BookingForm'
import { MovieListPage } from './components/MovieListPage'
import { MovieDetailsPage } from './components/MovieDetailsPage'
import { ConfirmationPage } from './components/ConfirmationPage'

function App() {

  return (
    <div className="container">
        <Routes>
            <Route path='/' element={<MovieListPage />} />
            <Route path='/movie/:id' element={<MovieDetailsPage /> } />
            <Route path='/booking/:id' element={<BookingForm />} />
            <Route path='/confirmation' element={<ConfirmationPage />} />
        </Routes>
    </div>
  )
}

export default App
