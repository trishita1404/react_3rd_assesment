import {
  Box,
  TextField,
  MenuItem,
  Typography,
} from "@mui/material";

type Props = {
  priceFilter: number;
  setPriceFilter: (value: number) => void;
  ratingFilter: number;
  setRatingFilter: (value: number) => void;
  sortOption: string;
  setSortOption: (value: string) => void;
};

const Filters = ({
  priceFilter,
  setPriceFilter,
  ratingFilter,
  setRatingFilter,
  sortOption,
  setSortOption,
}: Props) => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 2,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      <Typography variant="h6">Filters:</Typography>

      {/* Price Filter */}
      <TextField
        label="Min Price"
        type="number"
        size="small"
        value={priceFilter}
        onChange={(e) => setPriceFilter(Number(e.target.value))}
      />

      {/* Rating Filter */}
      <TextField
        label="Min Rating"
        type="number"
        size="small"
        inputProps={{ min: 0, max: 5, step: 0.1 }}
        value={ratingFilter}
        onChange={(e) => setRatingFilter(Number(e.target.value))}
      />

      {/* Alphabet Sorting */}
      <TextField
        select
        label="Sort By"
        size="small"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
        sx={{ minWidth: 150 }}
      >
        <MenuItem value="">None</MenuItem>
        <MenuItem value="price-asc">Price: Low to High</MenuItem>
        <MenuItem value="price-desc">Price: High to Low</MenuItem>
        <MenuItem value="name">Name (A-Z)</MenuItem>
      </TextField>
    </Box>
  );
};

export default Filters;