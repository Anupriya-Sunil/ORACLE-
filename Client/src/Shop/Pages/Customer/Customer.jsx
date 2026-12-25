import React, { useEffect, useState } from "react";
import Styles from "./Customer.module.css";
import axios from "axios";
import { useNavigate } from "react-router";
import {
  Box,
  Paper,
  Typography,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  TextField,
  InputAdornment,
  Chip,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import GroupIcon from "@mui/icons-material/Group";
import AddIcon from "@mui/icons-material/Add";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

const API = "http://127.0.0.1:8000";

const Customer = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [snack, setSnack] = useState({
    open: false,
    msg: "",
    severity: "success",
  });

  const showSnack = (msg, severity = "success") =>
    setSnack({ open: true, msg, severity });

  const closeSnack = () => setSnack((s) => ({ ...s, open: false }));

  const loadcustomers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/Customer/`);
      setCustomers(res.data.customerdata || []);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load customers", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadcustomers();
  }, []);

  const handlesubmit = async () => {
    if (!name.trim()) return showSnack("Enter customer name", "error");
    if (!contact.trim()) return showSnack("Enter contact number", "error");

    try {
      setSaving(true);

      const Fdata = new FormData();
      Fdata.append("customer_name", name);
      Fdata.append("customer_number", contact);

      const res = await axios.post(`${API}/Customer/`, Fdata);

      showSnack("Customer added successfully", "success");
      setName("");
      setContact("");
      loadcustomers();

      navigate(`/Shop/Products/${res.data.userId}`);
    } catch (err) {
      console.error(err);
      showSnack("Insert failed", "error");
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
              SHOP
            </Typography>

            <Typography className={Styles.title}>
              Customer Management
            </Typography>

            <Typography className={Styles.subtitle}>
              Add and manage your customers
            </Typography>
          </Box>

          <Chip
            icon={<GroupIcon />}
            label={`Total: ${customers.length}`}
            className={Styles.typeChip}
          />
        </Box>

        {loading ? (
          <Box className={Styles.loading}>
            <CircularProgress />
            <Typography className={Styles.loadingText}>
              Loading...
            </Typography>
          </Box>
        ) : (
          <Box className={Styles.body}>
            {/* LEFT PREVIEW */}
            <Box className={Styles.previewBox}>
              <Box className={Styles.previewIconRing}>
                <div className={Styles.previewIconInner}>
                  <PersonIcon className={Styles.previewIcon} />
                </div>
              </Box>

              <Typography className={Styles.previewTitle}>
                {name || "Customer Name"}
              </Typography>

              <Typography className={Styles.previewSub}>
                {contact || "Phone Number"}
              </Typography>

              <Box className={Styles.previewMeta}>
                <div className={Styles.previewPill}>
                  <GroupIcon className={Styles.pillIcon} />
                  <span>Customers: {customers.length}</span>
                </div>
              </Box>
            </Box>

            {/* RIGHT FORM */}
            <Box className={Styles.details}>
              <Box className={Styles.formGrid}>
                {/* Name */}
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <PersonIcon />
                  </Box>

                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>
                      Customer Name
                    </Typography>

                    <TextField
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter customer name"
                      className={Styles.input}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>

                {/* Contact */}
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <PhoneIcon />
                  </Box>

                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>
                      Contact Number
                    </Typography>

                    <TextField
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="Enter phone number"
                      className={Styles.input}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PhoneIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              {/* Actions */}
              <Box className={Styles.actions}>
                <Button
                  onClick={handlesubmit}
                  disabled={saving}
                  startIcon={<AddIcon />}
                  className={Styles.primaryBtn}
                  type="button"
                >
                  {saving ? "Saving..." : "Add Customer"}
                </Button>

                <Button
                  onClick={() => {
                    setName("");
                    setContact("");
                  }}
                  disabled={saving}
                  startIcon={<RestartAltIcon />}
                  className={Styles.ghostBtn}
                  type="button"
                >
                  Reset
                </Button>
              </Box>
            </Box>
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

export default Customer;