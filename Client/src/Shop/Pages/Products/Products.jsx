import React, { useEffect, useState } from "react";
import axios from "axios";
import Styles from "./Products.module.css";
import { Link, useParams } from "react-router";
import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import StorefrontIcon from "@mui/icons-material/Storefront";

const API = "http://127.0.0.1:8000";

const Products = () => {
  const shopId = sessionStorage.getItem("sid");
  const { id } = useParams(); // customer id

  const [shopproducts, setShopproducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [snack, setSnack] = useState({
    open: false,
    msg: "",
    severity: "success",
  });

  const showSnack = (msg, severity = "success") =>
    setSnack({ open: true, msg, severity });

  const closeSnack = () => setSnack((s) => ({ ...s, open: false }));

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `${API}/ShopproductFetch/${shopId}/`
        );
        setShopproducts(res.data.shopproductdata || []);
      } catch (err) {
        console.error(err);
        showSnack("Failed to load products", "error");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [shopId]);

  // ADD TO CART
  const addToCart = async (shopproductId) => {
    try {
      const res = await axios.post(`${API}/add-to-cart/`, {
        customer_id: id,
        shopproduct_id: shopproductId,
      });

      showSnack(res.data.msg || "Added to cart");
    } catch (err) {
      console.error(err);
      showSnack("Add to cart failed", "error");
    }
  };

  return (
    <Box>
        {/* Header */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              SHOP
            </Typography>

            <Typography className={Styles.title}>
              Shop Products
            </Typography>

            <Typography className={Styles.subtitle}>
              Browse and add products to cart
            </Typography>
          </Box>

          <Chip
            icon={<Inventory2Icon />}
            label={`Total: ${shopproducts.length}`}
            className={Styles.typeChip}
          />
        </Box>

        {/* Cart Button */}
        <Box className={Styles.cartRow}>
          <Link to={`/Shop/Cart/${id}`} className={Styles.cartLink}>
            <Button
              startIcon={<ShoppingCartIcon />}
              className={Styles.primaryBtn}
            >
              Go to Cart
            </Button>
          </Link>
        </Box>

        {/* Body */}
        {loading ? (
          <Box className={Styles.loading}>
            <CircularProgress />
          </Box>
        ) : shopproducts.length === 0 ? (
          <Box className={Styles.empty}>
            <StorefrontIcon className={Styles.emptyIcon} />
            <Typography>No products available</Typography>
          </Box>
        ) : (
          <Box className={Styles.grid}>
            {shopproducts.map((p) => (
              <Box key={p.id} className={Styles.productCard}>
                <Box className={Styles.iconWrap}>
                  <Inventory2Icon />
                </Box>

                <Typography className={Styles.productName}>
                  {p.product_name}
                </Typography>

                <Chip
                  label={
                    p.available_stock > 0
                      ? `Stock: ${p.available_stock}`
                      : "Out of Stock"
                  }
                  className={
                    p.available_stock > 0
                      ? Styles.stockChip
                      : Styles.outChip
                  }
                />

                {p.available_stock > 0 && (
                  <Button
                    startIcon={<AddShoppingCartIcon />}
                    onClick={() => addToCart(p.id)}
                    className={Styles.addBtn}
                  >
                    Add to Cart
                  </Button>
                )}
              </Box>
            ))}
          </Box>
        )}

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={closeSnack}
          severity={snack.severity}
          variant="filled"
          sx={{ fontWeight: 900 }}
        >
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Products;