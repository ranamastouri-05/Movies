import { useState } from 'react'

import MovieList from '../components/home/MovieList'

import Navbar from '../components/home/navbar'
function Home() {

  const [filters, setFilters] = useState({
    name: '',
    rating: 0,
  });
  

  return (
    <>
      <Navbar
        filters={filters}
        setFilters={setFilters}
        onSearchChange={(name) =>
          setFilters((currentFilters) => ({ ...currentFilters, name }))
        }
      />

      <MovieList filters={filters} />
    </>
  )
}

export default Home ;
