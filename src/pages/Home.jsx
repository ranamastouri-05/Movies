import { useState } from 'react'

import MovieList from '../components/home/MovieList'

import Navbar from '../components/home/navbar'
function Home() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <MovieList/>
    </>
  )
}

export default Home ;
