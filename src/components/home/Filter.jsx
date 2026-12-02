import { Box, MenuItem, TextField } from "@mui/material";

function Filter({ filters, setFilters }) {
  const fieldStyles = {
    width: 140,
    flexShrink: 0,
    '& .MuiOutlinedInput-root': {
      height: 45,
      color: '#fff',
      backgroundColor: '#151821',
      borderRadius: '12px',
    },
    '& .MuiInputLabel-root': {
      color: '#9298A8',
    },
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: 'rgba(255,255,255,0.2)',
    },
    '& .MuiSvgIcon-root': {
      color: '#A78BFA',
    },
  };

  return (
    <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
      <TextField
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
        sx={fieldStyles}
      >
        <MenuItem value={0}>All</MenuItem>
        <MenuItem value={6}>6+ / 10</MenuItem>
        <MenuItem value={7}>7+ / 10</MenuItem>
        <MenuItem value={8}>8+ / 10</MenuItem>
        <MenuItem value={9}>9+ / 10</MenuItem>
        <MenuItem value={10}>10 / 10</MenuItem>
      </TextField>

      <TextField
        select
        size="small"
        label="Sort by name"
        value={filters.sort}
        onChange={(e) =>
          setFilters((currentFilters) => ({
            ...currentFilters,
            sort: e.target.value,
          }))
        }
        sx={fieldStyles}
      >
        <MenuItem value="default">Default order</MenuItem>
        <MenuItem value="az">A to Z</MenuItem>
      </TextField>
    </Box>
  );
}

export default Filter;