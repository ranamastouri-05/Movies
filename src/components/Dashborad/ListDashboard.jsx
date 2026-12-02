import { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import DashboardCard from './DashboardCard';
// import movies from '../../movie';

function MovieListDashboard({ movies, onEdit, onDelete }) {

  const [visibleMovies, setVisibleMovies] = useState(4);

  const handleLoadMore = () => {
    setVisibleMovies((prev) => prev + 3);
  };

  return (
    <Box>



      {/* Movie Grid */}
      <Grid 
        container
        spacing={8}
        justifyContent="center"
        alignItems="center"

      >

        {movies.slice(0, visibleMovies).map((movie) => (

          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            key={movie.id}
          >
            <DashboardCard
              movie={movie}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          </Grid>

        ))}

      </Grid>

      {/* Load More Button */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: 6,
        }}
      >

        {visibleMovies < movies.length && (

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

        {visibleMovies >= movies.length && (
          <Typography sx={{ color: '#9298A8' }}>
            You've explored all movies.
          </Typography>
        )}

      </Box>

    </Box>
  );
}

export default MovieListDashboard;