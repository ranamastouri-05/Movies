
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
  Chip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import LogoutIcon from "@mui/icons-material/Logout";
import MovieIcon from "@mui/icons-material/Movie";
// import IconButton from "@mui/material/IconButton";

import MovieListDashboard from "../components/Dashborad/ListDashboard";
import "../style/Dashboard.css";
import { getMovies } from "../movieStorage";


function Dashboard() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState(getMovies);

  const [movie, setMovie] = useState({
      id: "",
      name: "",
      genre: "",
      rating: "",
      description: "",
      image: "",
  });

  const [editId, setEditId] = useState(null);

  // Save movies whenever the list changes
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // Add or update movie
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      setMovies((prev) =>
        prev.map((item) =>
          item.id === editId
            ? { ...movie, id: editId }
            : item
        )
      );

      setEditId(null);
    } else {
      setMovies((prev) => [
        ...prev,
        { ...movie, rating: Number(movie.rating), id: Date.now() },
      ]);
    }

    setMovie({
      id: "",
      name: "",
      genre: "",
      rating: "",
      description: "",
      image: "",
    });
  };

  // Delete movie
  const deleteMovie = (id) => {
    setMovies((prev) => prev.filter((item) => item.id !== id));
  };

  // Edit movie
  const editMovie = (item) => {
    setMovie({
      id: item.id,
      name: item.name,
      genre: item.genre || "",
      rating: item.rating,
      description: item.description,
      image: item.image,
    });

    setEditId(item.id);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/login");
  };

  return (
    <Box className="dashboard">

      {/* SIDEBAR */}
      <Box className="sidebar">
        <Typography variant="h5" className="logo">
          MOVIE<span>ADMIN</span>
        </Typography>

        <Box className="sidebar-menu">
          <Typography className="menu-active">
            <MovieIcon /> Movie Management
          </Typography>
        </Box>

        <Button
          startIcon={<LogoutIcon />}
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Box>

      {/* MAIN CONTENT */}
      <Box className="dashboard-content">

        <Box className="dashboard-header">
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Dashboard
            </Typography>

            <Typography color="text.secondary">
              Manage your movie collection
            </Typography>
          </Box>

          <Chip label="Administrator" color="success" />
        </Box>

        {/* STATISTICS */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={4}>
            <Paper className="stat-card">
              <MovieIcon />
              <Typography color="text.secondary">
                Total Movies
              </Typography>
              <Typography variant="h4" fontWeight="bold">
                {movies.length}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        {/* ADD MOVIE FORM */}
        <Paper className="movie-form">
          <Typography variant="h5" fontWeight="bold" mb={3}>
            {editId !== null ? "Edit Movie" : "Add New Movie"}
          </Typography>

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Movie Title"
                  value={movie.name}
                  onChange={(e) =>
                    setMovie({ ...movie, name: e.target.value })
                  }
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Genre"
                  value={movie.genre}
                  onChange={(e) =>
                    setMovie({ ...movie, genre: e.target.value })
                  }
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="rating"
                  type="number"
                  value={movie.rating}
                  onChange={(e) =>
                    setMovie({ ...movie, rating: e.target.value })
                  }
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="description"
                
                  value={movie.description}
                  onChange={(e) =>
                    setMovie({ ...movie, description: e.target.value })
                  }
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Poster Image URL"
                  value={movie.image}
                  onChange={(e) =>
                    setMovie({ ...movie, image: e.target.value })
                  }
                  required
                />
              </Grid>
            </Grid>

            <Button
              type="submit"
              variant="contained"
              startIcon={<AddIcon />}
              className="add-movie-btn"
            >
              {editId !== null ? "Update Movie" : "Add Movie"}
            </Button>

            {editId !== null && (
              <Button
                onClick={() => {
                  setEditId(null);
                  setMovie({
                    id: "",
                    name: "",
                    genre: "",
                    rating: "",
                    description: "",
                    image: "",
                 
                  });
                }}
                sx={{ ml: 2 }}
              >
                Cancel
              </Button>
            )}
          </Box>
        </Paper>

        <MovieListDashboard
          movies={movies}
          onEdit={editMovie}
          onDelete={deleteMovie}
        />

       

        {movies.length === 0 && (
          <Typography color="text.secondary" mt={2}>
            No movies added yet. Start by adding your first movie!
          </Typography>
        )}

      </Box>
    </Box>
  );
}

export default Dashboard;
