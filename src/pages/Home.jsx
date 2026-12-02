import { useState } from 'react'

import MovieList from '../components/home/MovieList'

import Navbar from '../components/home/navbar'
function Home() {

  const [filters, setFilters] = useState({
    name: '',
    rating: 0,
    sort: 'default',
  });
  const [activeCategory, setActiveCategory] = useState('All Movies');
  

  return (
    <>
      <Navbar
        onSearchChange={(name) =>
          setFilters((currentFilters) => ({ ...currentFilters, name }))
        }
        onCategoryChange={setActiveCategory}
      />

      <MovieList
        filters={filters}
        setFilters={setFilters}
        activeCategory={activeCategory}
      />
    </>
  )
}

export default Home ;
