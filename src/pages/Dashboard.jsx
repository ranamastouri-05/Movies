
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Chip,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import LogoutIcon from "@mui/icons-material/Logout";
import MovieIcon from "@mui/icons-material/Movie";

import "../style/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [movies, setMovies] = useState(() => {
    return JSON.parse(localStorage.getItem("movies") || "[]");
  });

  const [movie, setMovie] = useState({
    title: "",
    genre: "",
    year: "",
    poster: "",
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
        { ...movie, id: Date.now() },
      ]);
    }

    setMovie({
      title: "",
      genre: "",
      year: "",
      poster: "",
    });
  };

  // Delete movie
  const deleteMovie = (id) => {
    setMovies((prev) => prev.filter((item) => item.id !== id));
  };

  // Edit movie
  const editMovie = (item) => {
    setMovie({
      title: item.title,
      genre: item.genre,
      year: item.year,
      poster: item.poster,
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
                  value={movie.title}
                  onChange={(e) =>
                    setMovie({ ...movie, title: e.target.value })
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
                  label="Release Year"
                  type="number"
                  value={movie.year}
                  onChange={(e) =>
                    setMovie({ ...movie, year: e.target.value })
                  }
                  required
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Poster Image URL"
                  value={movie.poster}
                  onChange={(e) =>
                    setMovie({ ...movie, poster: e.target.value })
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
                    title: "",
                    genre: "",
                    year: "",
                    poster: "",
                  });
                }}
                sx={{ ml: 2 }}
              >
                Cancel
              </Button>
            )}
          </Box>
        </Paper>

        {/* MOVIES LIST */}
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Your Movies ({movies.length})
        </Typography>

        <Grid container spacing={3}>
          {movies.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card className="movie-card">

                <CardMedia
                  component="img"
                  height="220"
                  image={item.poster}
                  alt={item.title}
                />

                <CardContent>
                  <Typography variant="h6" fontWeight="bold">
                    {item.title}
                  </Typography>

                  <Typography color="text.secondary">
                    {item.genre} · {item.year}
                  </Typography>

                  <Box className="movie-actions">
                    <IconButton
                      color="primary"
                      onClick={() => editMovie(item)}
                    >
                      <EditIcon />
                    </IconButton>

                    <IconButton
                      color="error"
                      onClick={() => deleteMovie(item.id)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </CardContent>

              </Card>
            </Grid>
          ))}
        </Grid>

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
