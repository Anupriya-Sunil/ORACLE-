import React, { useEffect, useState } from "react";
import axios from "axios";
import Styles from "./Cart.module.css";
import { useParams, useNavigate } from "react-router";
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
import RemoveIcon from "@mui/icons-material/Remove";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import PaymentsIcon from "@mui/icons-material/Payments";

const API = "http://127.0.0.1:8000";

const Cart = () => {
  const { id } = useParams(); // customer id
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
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
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/view-cart/${id}/`);
      setCartItems(res.data.cart || []);
      calculateTotal(res.data.cart || []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load cart", "error");
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = (items) => {
    let sum = 0;
    items.forEach((i) => {
      sum += i.bookingitem_qty * i.bookingitem_price;
    });
    setTotal(sum);
  };

  const increaseQty = async (itemId) => {
    try {
      await axios.post(`${API}/cart-increase/${itemId}/`);
      loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  const decreaseQty = async (itemId) => {
    try {
      await axios.post(`${API}/cart-decrease/${itemId}/`);
      loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  const removeItem = async (itemId) => {
    try {
      await axios.delete(`${API}/cart-delete/${itemId}/`);
      showSnack("Item removed");
      loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCheckout = async () => {
    try {
      const res = await axios.post(`${API}/checkout/${id}/`, {
        amount: total,
      });

      showSnack("Checkout successful");
      navigate(`/Shop/Bills/${res.data.bookingId}`);
    } catch (err) {
      console.error(err);
      showSnack("Checkout failed", "error");
    }
  };

  return (
    <Box >
        {/* HEADER */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              SHOP
            </Typography>

            <Typography className={Styles.title}>
              My Cart
            </Typography>

            <Typography className={Styles.subtitle}>
              Review your selected products
            </Typography>
          </Box>

          <Chip
            icon={<ShoppingCartIcon />}
            label={`Items: ${cartItems.length}`}
            className={Styles.typeChip}
          />
        </Box>

        {/* Back Button */}
        <Box className={Styles.topRow}>
          <Button
            startIcon={<ArrowBackIcon />}
            className={Styles.ghostBtn}
            onClick={() => navigate(`/Shop/products/${id}`)}
          >
            Back to Products
          </Button>
        </Box>

        {loading ? (
          <Box className={Styles.loading}>
            <CircularProgress />
          </Box>
        ) : cartItems.length === 0 ? (
          <Box className={Styles.empty}>
            <ShoppingCartIcon className={Styles.emptyIcon} />
            <Typography>Your cart is empty</Typography>
            <Button
              className={Styles.primaryBtn}
              onClick={() => navigate(`/Shop/products/${id}`)}
            >
              Continue Shopping
            </Button>
          </Box>
        ) : (
          <>
            {/* CART ITEMS */}
            <Box className={Styles.items}>
              {cartItems.map((item) => (
                <Box key={item.id} className={Styles.itemCard}>
                  <Typography className={Styles.productName}>
                    {item.shopproduct__product__product_name}
                  </Typography>

                  <Typography className={Styles.price}>
                    ₹{item.bookingitem_price}
                  </Typography>

                  <Box className={Styles.qtyControls}>
                    <Button
                      className={Styles.qtyBtn}
                      onClick={() => decreaseQty(item.id)}
                    >
                      <RemoveIcon />
                    </Button>

                    <Typography className={Styles.qtyText}>
                      {item.bookingitem_qty}
                    </Typography>

                    <Button
                      className={Styles.qtyBtn}
                      onClick={() => increaseQty(item.id)}
                    >
                      <AddIcon />
                    </Button>
                  </Box>

                  <Typography className={Styles.itemTotal}>
                    ₹{item.bookingitem_qty * item.bookingitem_price}
                  </Typography>

                  <Button
                    startIcon={<DeleteIcon />}
                    className={Styles.deleteBtn}
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </Button>
                </Box>
              ))}
            </Box>

            {/* TOTAL */}
            <Box className={Styles.totalBox}>
              <Typography className={Styles.totalText}>
                Grand Total: ₹{total}
              </Typography>

              <Button
                startIcon={<PaymentsIcon />}
                className={Styles.primaryBtn}
                onClick={handleCheckout}
              >
                Checkout
              </Button>
            </Box>
          </>
        )}

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={closeSnack}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert severity={snack.severity} variant="filled">
          {snack.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Cart;