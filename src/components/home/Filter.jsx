import { MenuItem, TextField } from "@mui/material";

function Filter({ filters, setFilters }) {
  return (
    <TextField
      className="navbar-rating-filter"
      select
      size="small"
      label="Min rating"
      value={filters.rating}
      onChange={(e) =>
        setFilters((currentFilters) => ({
          ...currentFilters,
          rating: Number(e.target.value),
        }))
      }
    >
      <MenuItem value={0}>All</MenuItem>
      <MenuItem value={6}>6+ / 10</MenuItem>
      <MenuItem value={7}>7+ / 10</MenuItem>
      <MenuItem value={8}>8+ / 10</MenuItem>
      <MenuItem value={9}>9+ / 10</MenuItem>
      <MenuItem value={10}>10 / 10</MenuItem>
    </TextField>
  );
}

export default Filter;