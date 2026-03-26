import { Container, Typography } from "@mui/material";
import ProductGrid from "../components/ProductGrid";

const Home = () => {
  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Products
      </Typography>

      <ProductGrid />
    </Container>
  );
};

export default Home;