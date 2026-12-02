
import { useState } from 'react';
import '../../style/navbar.css';
import SearchIcon from '@mui/icons-material/Search';
import MovieFilterIcon from '@mui/icons-material/MovieFilter';
import Button from '@mui/material/Button';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Filter from './Filter';
const categories = [
  'All Movies',
  'Action',
  'Adventure',
  'Sci-Fi',
  'Drama',
  'Thriller',
  'Comedy',
  'Horror',
];

function Navbar({ filters, setFilters, onSearchChange, onCategoryChange }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Movies');

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearch(value);

    onSearchChange?.(value);
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
    onCategoryChange?.(category);
  };

  return (
    <header className="navbar">
      <div className="navbar-main">

        {/* LOGO */}
        <a href="/" className="navbar-logo">
          <div className="logo-icon">
            <MovieFilterIcon />
          </div>

          <span>
            CINE<span className="logo-highlight">VERSE</span>
          </span>
        </a>

        <div className="navbar-controls">
          {/* SEARCH */}
          <div className="navbar-search">
            <SearchIcon className="search-icon" />

            <input
              type="text"
              placeholder="Search your next movie..."
              value={search}
              onChange={handleSearch}
            />

            <span className="search-shortcut">⌕</span>
          </div>
          <Filter filters={filters} setFilters={setFilters} />
        </div>

        {/* RIGHT SIDE */}
        <div className="navbar-right">
          <span className="navbar-status">
            <span className="status-dot"></span>
            YOUR CINEMA SPACE
          </span>
          <Button
            variant="outlined"
            color="inherit"
            startIcon={<LockOutlinedIcon />}
            href="/login"
            sx={{
              borderRadius: '12px',
              textTransform: 'none',
              fontWeight: 600,
              px: 2.5,
              borderColor: 'rgba(255,255,255,0.3)',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                borderColor: '#fff',
              },
            }}
          >
            Admin Login
          </Button>
        </div>

      </div>

      {/* CATEGORY NAVIGATION */}
      <div className="category-section">
        <div className="category-label">EXPLORE</div>

        <nav className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-button ${
                selectedCategory === category ? 'active' : ''
              }`}
              onClick={() => handleCategory(category)}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
