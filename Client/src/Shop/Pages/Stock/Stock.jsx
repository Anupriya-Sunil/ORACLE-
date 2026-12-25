import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Styles from "./Stock.module.css";
import { useNavigate, useParams } from "react-router";
import {
  Box,
  Paper,
  Typography,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  Chip,
  TextField,
  InputAdornment,
  IconButton,
} from "@mui/material";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EventIcon from "@mui/icons-material/Event";
import NumbersIcon from "@mui/icons-material/Numbers";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CloseIcon from "@mui/icons-material/Close";
import SaveIcon from "@mui/icons-material/Save";

const API = "http://127.0.0.1:8000";

const Stock = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // shopproduct_id

  const [quantity, setQuantity] = useState("");
  const [date, setDate] = useState("");
  const [stocks, setStocks] = useState([]);

  const [editId, setEditId] = useState(null);
  const [editQty, setEditQty] = useState("");
  const [editDate, setEditDate] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [snack, setSnack] = useState({ open: false, msg: "", severity: "success" });
  const showSnack = (msg, severity = "success") => setSnack({ open: true, msg, severity });
  const closeSnack = () => setSnack((s) => ({ ...s, open: false }));

  const loadStocks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/stock/`, { params: { shopproduct_id: id } });
      setStocks(res.data.stockdata || []);
    } catch (err) {
      console.log(err);
      showSnack("Failed to load stocks", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStocks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const productName = useMemo(() => {
    return stocks?.[0]?.product_name || "Stock";
  }, [stocks]);

  const totalStock = useMemo(() => {
    return (stocks || []).reduce((sum, x) => sum + Number(x.stock_qty || 0), 0);
  }, [stocks]);

  const handleSubmit = async () => {
    if (!quantity.trim()) return showSnack("Enter quantity", "error");
    if (!date) return showSnack("Select date", "error");

    const payload = { shopproduct_id: id, stock_qty: quantity, stock_date: date };

    try {
      setSaving(true);
      const res = await axios.post(`${API}/stock/`, payload);
      showSnack(res.data.msg || "Inserted", "success");
      setQuantity("");
      setDate("");
      await loadStocks();
    } catch (err) {
      console.log(err);
      showSnack("Insert failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (rowId) => {
    if (!window.confirm("Delete this stock?")) return;
    try {
      await axios.delete(`${API}/Deletestock/${rowId}`);
      showSnack("Deleted", "success");
      await loadStocks();
    } catch (err) {
      console.log(err);
      showSnack("Delete failed", "error");
    }
  };

  const startEdit = (row) => {
    setEditId(row.id);
    setEditQty(String(row.stock_qty ?? ""));
    setEditDate(row.stock_date || "");
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditQty("");
    setEditDate("");
  };

  const saveEdit = async () => {
    if (!editQty.trim()) return showSnack("Enter quantity", "error");
    if (!editDate) return showSnack("Select date", "error");

    try {
      setSaving(true);
      const res = await axios.put(`${API}/Editstock/${editId}`, {
        stock_qty: editQty,
        stock_date: editDate,
      });
      showSnack(res.data.msg || "Updated", "success");
      cancelEdit();
      await loadStocks();
    } catch (err) {
      console.log(err);
      showSnack("Update failed", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box >
        {/* Header */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              INVENTORY
            </Typography>

            <Typography className={Styles.title}>Stock Details</Typography>

            <Typography className={Styles.subtitle}>
              Add / edit stock entries for this product
            </Typography>
          </Box>

          <Box className={Styles.headerRight}>
            <Chip
              icon={<Inventory2Icon />}
              label={productName}
              className={Styles.typeChip}
            />

            <Button
              className={Styles.backBtn}
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate("/Shop/Shopproduct")}
              type="button"
            >
              Back
            </Button>
          </Box>
        </Box>

        {loading ? (
          <Box className={Styles.loading}>
            <CircularProgress />
            <Typography className={Styles.loadingText}>Loading...</Typography>
          </Box>
        ) : (
          <>
            {/* Body */}
            <Box className={Styles.body}>
              {/* Left preview */}
              <Box className={Styles.previewBox}>
                <Box className={Styles.previewIconRing}>
                  <div className={Styles.previewIconInner}>
                    <Inventory2Icon className={Styles.previewIcon} />
                  </div>
                </Box>

                <Typography className={Styles.previewTitle}>{productName}</Typography>

                <Typography className={Styles.previewSub}>
                  Total stock added: <span className={Styles.total}>{totalStock}</span>
                </Typography>

                <Box className={Styles.previewMeta}>
                  <div className={Styles.previewPill}>
                    <NumbersIcon className={Styles.pillIcon} />
                    <span>Records: {stocks.length}</span>
                  </div>
                </Box>
              </Box>

              {/* Right form */}
              <Box className={Styles.details}>
                <Box className={Styles.formGrid}>
                  <Box className={Styles.fieldCard}>
                    <Box className={Styles.iconWrap}>
                      <NumbersIcon />
                    </Box>

                    <Box className={Styles.fieldContent}>
                      <Typography className={Styles.label}>Stock Quantity</Typography>

                      <TextField
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="Enter Stock Quantity"
                        className={Styles.input}
                        fullWidth
                        type="number"
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <NumbersIcon className={Styles.inputIcon} />
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Box>
                  </Box>

                  <Box className={Styles.fieldCard}>
                    <Box className={Styles.iconWrap}>
                      <EventIcon />
                    </Box>

                    <Box className={Styles.fieldContent}>
                      <Typography className={Styles.label}>Stock Date</Typography>

                      <TextField
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={Styles.input}
                        fullWidth
                        type="date"
                        InputLabelProps={{ shrink: true }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <EventIcon className={Styles.inputIcon} />
                            </InputAdornment>
                          ),
                        }}
                      />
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
                    {saving ? "Saving..." : "Add Stock"}
                  </Button>

                  <Button
                    onClick={() => {
                      setQuantity("");
                      setDate("");
                    }}
                    disabled={saving}
                    className={Styles.ghostBtn}
                    type="button"
                  >
                    Reset
                  </Button>
                </Box>
              </Box>
            </Box>

            {/* Table */}
            <Box className={Styles.tableCard}>
              <Typography className={Styles.tableTitle}>Stock Records</Typography>

              {stocks.length === 0 ? (
                <Box className={Styles.empty}>
                  <WarningAmberIcon className={Styles.emptyIcon} />
                  <Typography className={Styles.emptyTitle}>No stock records</Typography>
                  <Typography className={Styles.emptySub}>
                    Add quantity and date above, then click “Add Stock”.
                  </Typography>
                </Box>
              ) : (
                <Box className={Styles.tableWrap}>
                  <table className={Styles.table}>
                    <thead>
                      <tr>
                        <th>SI NO</th>
                        <th>PRODUCT</th>
                        <th>STOCK QTY</th>
                        <th>DATE</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stocks.map((d, index) => (
                        <tr key={d.id}>
                          <td>{index + 1}</td>
                          <td className={Styles.boldCell}>{d.product_name || "-"}</td>
                          <td>
                            <span className={Styles.stockOk}>{d.stock_qty}</span>
                          </td>
                          <td>{d.stock_date}</td>
                          <td className={Styles.actionCell}>
                            <Button
                              onClick={() => startEdit(d)}
                              startIcon={<EditIcon />}
                              className={Styles.editBtn}
                              type="button"
                            >
                              Edit
                            </Button>

                            <Button
                              onClick={() => handleDelete(d.id)}
                              startIcon={<DeleteIcon />}
                              className={Styles.dangerBtn}
                              type="button"
                            >
                              Delete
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

      {/* Edit Modal */}
      {editId && (
        <div className={Styles.backdrop} onClick={cancelEdit}>
          <div className={Styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={Styles.modalHeader}>
              <Typography className={Styles.modalTitle}>Edit Stock</Typography>
              <IconButton onClick={cancelEdit} className={Styles.modalClose}>
                <CloseIcon />
              </IconButton>
            </div>

            <Box className={Styles.modalBody}>
              <TextField
                value={editQty}
                onChange={(e) => setEditQty(e.target.value)}
                placeholder="Stock Quantity"
                className={Styles.input}
                fullWidth
                type="number"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <NumbersIcon className={Styles.inputIcon} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                value={editDate}
                onChange={(e) => setEditDate(e.target.value)}
                className={Styles.input}
                fullWidth
                type="date"
                InputLabelProps={{ shrink: true }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EventIcon className={Styles.inputIcon} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            <div className={Styles.modalActions}>
              <Button onClick={cancelEdit} className={Styles.ghostBtn} type="button">
                Cancel
              </Button>
              <Button
                onClick={saveEdit}
                className={Styles.primaryBtn}
                startIcon={<SaveIcon />}
                type="button"
              >
                Save
              </Button>
            </div>
          </div>
        </div>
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

export default Stock;