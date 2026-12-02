
import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';

function Cardd({movie}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <Card
      sx={{
        maxWidth: 300,
        backgroundColor: '#15171E',
        color: '#fff',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.08)',
        transition: '0.3s ease',

        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: '0 15px 35px rgba(0,0,0,0.5)',
          borderColor: '#A78BFA',
        },

        '&:hover .movie-image': {
          transform: 'scale(1.06)',
        },
      }}
    >
      <Box sx={{ overflow: 'hidden', position: 'relative' }}>
        <CardMedia
          component="img"
          className="movie-image"
          height="380"
          image={movie.image}
          alt={movie.name}
          sx={{
            objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 12,
            right: 12,
            backgroundColor: 'rgba(0,0,0,0.8)',
            borderRadius: 2,
            p: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Rating
            value={movie.rating || 0}
            precision={0.1}
            readOnly
            size="small"
            sx={{ color: '#FFC857', fontSize: 15 }}
          />
          <Typography variant="caption" fontWeight="bold">
            {movie.rating || 'N/A'}
          </Typography>
        </Box>
      </Box>

      <CardContent sx={{ p: 2.5 }}>
        <Typography variant="h6" fontWeight="bold" mb={1}>
          {movie.name}
        </Typography>

        {movie.genre && (
          <Typography variant="caption" sx={{ color: '#C4B5FD', display: 'block', mb: 1 }}>
            {movie.genre}
          </Typography>
        )}

        <Typography
          variant="body2"
          sx={{
            color: '#9CA3AF',
            lineHeight: 1.6,
            display: '-webkit-box',
            WebkitLineClamp: showDetails ? 'unset' : 2,
            WebkitBoxOrient: 'vertical',
            overflow: showDetails ? 'visible' : 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {movie.description}
        </Typography>

        <Button
          fullWidth
          onClick={() => setShowDetails(!showDetails)}
          sx={{
            mt: 2,
            color: '#C4B5FD',
            backgroundColor: 'rgba(167,139,250,0.08)',
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,

            '&:hover': {
              backgroundColor: 'rgba(167,139,250,0.2)',
            },
          }}
        >
          {showDetails ? 'Show less ↑' : 'Read more →'}
        </Button>
      </CardContent>
    </Card>
  );
}

export default Cardd;






























// import Card from '@mui/material/Card';
// import movie from '../movie';
// import CardContent from '@mui/material/CardContent';
// import CardMedia from '@mui/material/CardMedia';
// import Typography from '@mui/material/Typography';
// import CardActionArea, { cardActionAreaClasses } from '@mui/material/CardActionArea';

//  function Cardd() {
//   return (
//     <Card sx={{ maxWidth: 345 }}>
//       <CardActionArea>
//         <CardMedia
//           component="img"
//           height="140"
//           image={movie.image}
//           alt="green iguana"
//         />
//         <CardContent>
//           <Typography gutterBottom variant="h5" component="div">
//            {movie.name}
//           </Typography>
//           <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//             {movie.description}
//           </Typography>

//         </CardContent>
//       </CardActionArea>
//     </Card>
//   );
// }
// export default Cardd
