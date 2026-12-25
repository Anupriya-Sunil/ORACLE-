import React, { useEffect, useMemo, useState } from "react";
import Styles from "./Shopproduct.module.css";
import axios from "axios";
import { Link } from "react-router";
import {
  Box,
  Paper,
  Typography,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  Chip,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import StorefrontIcon from "@mui/icons-material/Storefront";
import ListAltIcon from "@mui/icons-material/ListAlt";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const API = "http://127.0.0.1:8000";

const Shopproduct = () => {
  const sid = sessionStorage.getItem("sid");

  const [productId, setProductId] = useState("");
  const [products, setProducts] = useState([]);
  const [shopproducts, setShopproducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [snack, setSnack] = useState({ open: false, msg: "", severity: "success" });
  const showSnack = (msg, severity = "success") => setSnack({ open: true, msg, severity });
  const closeSnack = () => setSnack((s) => ({ ...s, open: false }));

  const loadShopproducts = async () => {
    const res = await axios.get(`${API}/ShopproductFetch/${sid}/`);
    setShopproducts(res.data.shopproductdata || []);
  };

  const loadAll = async () => {
    try {
      setLoading(true);
      const [pRes] = await Promise.all([
        axios.get(`${API}/Product/`),
      ]);
      setProducts(pRes.data.productdata || []);
      await loadShopproducts();
    } catch (e) {
      console.error(e);
      showSnack("Failed to load products", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectedProductName = useMemo(() => {
    const x = products.find((p) => String(p.id) === String(productId));
    return x?.product_name || "Select a product";
  }, [products, productId]);

  const handleSubmit = async () => {
    if (!productId) return showSnack("Please select a product", "error");

    try {
      setSaving(true);
      const fd = new FormData();
      fd.append("product_id", productId);
      fd.append("shop_id", sid);

      const res = await axios.post(`${API}/Shopproduct/`, fd);
      showSnack(res.data?.msg || "Product added!", "success");

      setProductId("");
      await loadShopproducts();
    } catch (e) {
      console.error(e);
      showSnack("Failed to add product", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API}/Deleteshopproduct/${id}`);
      showSnack("Deleted", "success");
      await loadShopproducts();
    } catch (e) {
      console.error(e);
      showSnack("Failed to delete", "error");
    }
  };

  return (
    <Box >
        {/* Header */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              SHOP
            </Typography>
            <Typography className={Styles.title}>Shop Product Management</Typography>
            <Typography className={Styles.subtitle}>
              Add products to your shop and manage stock quickly
            </Typography>
          </Box>

          <Chip
            icon={<StorefrontIcon />}
            label="Shop Panel"
            className={Styles.typeChip}
          />
        </Box>

        {/* Body */}
        {loading ? (
          <Box className={Styles.loading}>
            <CircularProgress />
            <Typography className={Styles.loadingText}>Loading...</Typography>
          </Box>
        ) : (
          <>
            <Box className={Styles.body}>
              {/* Left Preview (like MyProfile left card) */}
              <Box className={Styles.previewBox}>
                <Box className={Styles.previewIconRing}>
                  <div className={Styles.previewIconInner}>
                    <Inventory2Icon className={Styles.previewIcon} />
                  </div>
                </Box>

                <Typography className={Styles.previewTitle}>{selectedProductName}</Typography>

                <Typography className={Styles.previewSub}>
                  Add products to your shop list
                </Typography>

                <Box className={Styles.previewMeta}>
                  <div className={Styles.previewPill}>
                    <ListAltIcon className={Styles.pillIcon} />
                    <span>Total: {shopproducts.length}</span>
                  </div>
                </Box>
              </Box>

              {/* Right Form (like MyProfile details card) */}
              <Box className={Styles.details}>
                <Box className={Styles.formGrid}>
                  <Box className={Styles.fieldCard}>
                    <Box className={Styles.iconWrap}>
                      <Inventory2Icon />
                    </Box>

                    <Box className={Styles.fieldContent}>
                      <Typography className={Styles.label}>Select Product</Typography>

                      <FormControl fullWidth className={Styles.input}>
                        <Select
                          value={productId}
                          displayEmpty
                          onChange={(e) => setProductId(e.target.value)}
                          className={Styles.selectRoot}
                        >
                          <MenuItem value="">
                            <em>---- select your product ----</em>
                          </MenuItem>
                          {products.map((p) => (
                            <MenuItem key={p.id} value={p.id}>
                              {p.product_name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Box>
                  </Box>
                </Box>

                <Box className={Styles.actions}>
                  <Button
                    onClick={handleSubmit}
                    disabled={saving}
                    startIcon={<AddIcon />}
                    className={Styles.primaryBtn}
                    type="button"
                  >
                    {saving ? "Adding..." : "Add Product"}
                  </Button>

                  <Button
                    onClick={() => setProductId("")}
                    disabled={saving}
                    className={Styles.ghostBtn}
                    type="button"
                  >
                    Reset
                  </Button>
                </Box>
              </Box>
            </Box>

            {/* Table Section */}
            <Box className={Styles.tableCard}>
              <Typography className={Styles.tableTitle}>My Shop Products</Typography>

              {shopproducts.length === 0 ? (
                <Box className={Styles.empty}>
                  <WarningAmberIcon className={Styles.emptyIcon} />
                  <Typography className={Styles.emptyTitle}>No products added</Typography>
                  <Typography className={Styles.emptySub}>
                    Select a product above and click “Add Product”.
                  </Typography>
                </Box>
              ) : (
                <Box className={Styles.tableWrap}>
                  <table className={Styles.table}>
                    <thead>
                      <tr>
                        <th>SI NO</th>
                        <th>SHOP PRODUCT NAME</th>
                        <th>STOCK</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shopproducts.map((p, index) => (
                        <tr key={p.id}>
                          <td>{index + 1}</td>
                          <td className={Styles.boldCell}>{p.product_name}</td>
                          <td>
                            {p.available_stock > 0 ? (
                              <span className={Styles.stockOk}>{p.available_stock}</span>
                            ) : (
                              <span className={Styles.stockOut}>Out of Stock</span>
                            )}
                          </td>
                          <td className={Styles.actionCell}>
                            <Button
                              onClick={() => handleDelete(p.id)}
                              startIcon={<DeleteIcon />}
                              className={Styles.dangerBtn}
                              type="button"
                            >
                              Delete
                            </Button>

                            <Button
                              component={Link}
                              to={`/Shop/Stock/${p.id}`}
                              className={Styles.ghostBtn}
                              type="button"
                            >
                              View Stock
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Box>
              )}
            </Box>
          </>
        )}

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3200}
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

export default Shopproduct;