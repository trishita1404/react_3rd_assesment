import { useState } from "react";
import Grid from "@mui/material/Grid";
import { CircularProgress, Box } from "@mui/material";
import { useProducts } from "../services/productApi";
import ProductCard from "./ProductCard";
import Filters from "./Filters";
import type { Product } from "../types/product";

const ProductGrid = () => {
  const { data, isLoading } = useProducts();

  const [priceFilter, setPriceFilter] = useState<number>(0);
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [sortOption, setSortOption] = useState<string>("");

  if (isLoading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  let products: Product[] = data || [];

  //  Filtering
  products = products.filter((product) => {
    return (
      product.price >= priceFilter &&
      product.rating.rate >= ratingFilter
    );
  });

  //  Sorting
  if (sortOption === "price-asc") {
    products = [...products].sort((a, b) => a.price - b.price);
  } else if (sortOption === "price-desc") {
    products = [...products].sort((a, b) => b.price - a.price);
  } else if (sortOption === "name") {
    products = [...products].sort((a, b) =>
      a.title.localeCompare(b.title)
    );
  }

  return (
    <>
      <Filters
        priceFilter={priceFilter}
        setPriceFilter={setPriceFilter}
        ratingFilter={ratingFilter}
        setRatingFilter={setRatingFilter}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {products.map((product) => (
          <Grid key={product.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
            <ProductCard product={product} />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default ProductGrid;