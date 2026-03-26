import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Rating,
  Box,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import type { Product } from "../types/product";
import type { AppDispatch } from "../app/store";

type Props = {
  product: Product;
};

const ProductCard = ({ product }: Props) => {
  const dispatch = useDispatch<AppDispatch>();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: 1,
      })
    );
  };

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 3,
        boxShadow: 3,
        transition: "0.3s",
        "&:hover": {
          boxShadow: 6,
          transform: "translateY(-5px)",
        },
      }}
    >
      <CardMedia
        component="img"
        height="180"
        image={product.image}
        alt={product.title}
        sx={{ objectFit: "contain", p: 2 }}
      />

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          variant="subtitle1"
          gutterBottom
          sx={{ fontWeight: 600 }}
          noWrap
        >
          {product.title}
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Rating
            value={product.rating.rate}
            precision={0.5}
            readOnly
            size="small"
          />
          <Typography variant="body2" sx={{ ml: 1 }}>
            ({product.rating.count})
          </Typography>
        </Box>

        <Typography variant="h6" color="primary">
          ₹ {product.price}
        </Typography>
      </CardContent>

      <CardActions>
        <Button
          fullWidth
          variant="contained"
          onClick={handleAddToCart}
          sx={{
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 600,
          }}
        >
          Add to Cart
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;