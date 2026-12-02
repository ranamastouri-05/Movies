
import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Cardd from './MovieCard';
import Filter from './Filter';
import { getMovies } from '../../movieStorage';




function MovieList({ filters, setFilters, activeCategory }) {

  const [visibleMovies, setVisibleMovies] = useState(4);
  const [movies] = useState(getMovies);
  const normalizedCategory = activeCategory
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const filteredMovies = movies.filter((movie) => {
    const matchesName = movie.name
      .toLowerCase()
      .includes(filters.name.trim().toLowerCase());
    const matchesRating = Number(movie.rating) >= filters.rating;
    const matchesCategory =
      activeCategory === 'All Movies' ||
      (movie.genre || '')
        .split(',')
        .some(
          (genre) =>
            genre.trim().toLowerCase().replace(/[^a-z0-9]/g, '') ===
            normalizedCategory
        );

    return matchesName && matchesRating && matchesCategory;
  });

  if (filters.sort === 'az') {
    filteredMovies.sort((firstMovie, secondMovie) =>
      firstMovie.name.localeCompare(secondMovie.name, undefined, {
        sensitivity: 'base',
      })
    );
  }

  const handleLoadMore = () => {
    setVisibleMovies((prev) => prev + 3);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#0B0D13',
        color: '#fff',
        px: { xs: 2, md: 6 },
        py: 6,
      }}
    >

      {/* Section Header */}
      <Box
        sx={{
          mb: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 3,
          flexWrap: 'wrap',
        }}
      >
        <Box>
          <Typography
            variant="overline"
            sx={{
              color: '#A78BFA',
              letterSpacing: 3,
              fontWeight: 700,
            }}
          >
            EXPLORE THE COLLECTION
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              mt: 1,
              mb: 1,
              letterSpacing: -1,
            }}
          >
            Discover Movies<span style={{ color: '#A78BFA' }}>.</span>
          </Typography>

          <Typography sx={{ color: '#9298A8' }}>
            Find your next favorite movie from our collection.
          </Typography>
        </Box>

        <Filter filters={filters} setFilters={setFilters} />
      </Box>

      {/* Movie Grid */}
      <Grid 
        container
        spacing={8}
        justifyContent="center"
        alignItems="center"

      >

        {filteredMovies.slice(0, visibleMovies).map((movie) => (

          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={movie.id}
          >
            <Cardd movie={movie} />
          </Grid>

        ))}

      </Grid>

      {filteredMovies.length === 0 && (
        <Typography sx={{ color: '#9298A8', textAlign: 'center', mt: 4 }}>
          No movies match your filters.
        </Typography>
      )}

      {/* Load More Button */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: 6,
        }}
      >

        {visibleMovies < filteredMovies.length && (

          <Button
            onClick={handleLoadMore}
            variant="outlined"
            sx={{
              color: '#C4B5FD',
              borderColor: '#A78BFA',
              borderRadius: '10px',
              px: 5,
              py: 1.5,
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '15px',
              transition: '0.3s',

              '&:hover': {
                backgroundColor: 'rgba(167,139,250,0.12)',
                borderColor: '#C4B5FD',
                transform: 'translateY(-3px)',
              },
            }}
          >
            Load More Movies ↓
          </Button>

        )}

        {visibleMovies >= filteredMovies.length && filteredMovies.length > 0 && (
          <Typography sx={{ color: '#9298A8' }}>
            You've explored all movies.
          </Typography>
        )}

      </Box>

    </Box>
  );
}

export default MovieList;










































