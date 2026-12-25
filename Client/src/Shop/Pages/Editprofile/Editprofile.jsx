import React, { useEffect, useState } from "react";
import Styles from "./Editprofile.module.css";
import axios from "axios";
import { useNavigate } from "react-router";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";

import StorefrontIcon from "@mui/icons-material/Storefront";
import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

const API = "http://127.0.0.1:8000";

const Editprofile = () => {
  const navigate = useNavigate();
  const sid = sessionStorage.getItem("sid");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [location, setLocation] = useState("");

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

  const handleGet = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/ShopGetById/${sid}`);
      const data = res.data?.shopdata;
      setName(data?.shop_name || "");
      setEmail(data?.shop_email || "");
      setLocation(data?.shop_location || "");
    } catch (err) {
      console.error(err);
      showSnack("Failed to load profile", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!sid) {
      showSnack("Session expired. Please login again.", "error");
      navigate("/Guest/Login");
      return;
    }
    handleGet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const validate = () => {
    if (!name.trim()) return "Please enter shop name";
    if (!email.trim()) return "Please enter email";
    if (!email.includes("@")) return "Please enter a valid email";
    if (!location.trim()) return "Please enter location";
    return null;
  };

  const handlesubmit = async () => {
    const err = validate();
    if (err) return showSnack(err, "error");

    try {
      setSaving(true);
      const payload = {
        shop_name: name,
        shop_email: email,
        shop_location: location,
      };

      const res = await axios.put(`${API}/Editshop/${sid}`, payload);
      showSnack(res.data?.msg || "Profile updated successfully!", "success");
      setTimeout(() => navigate("/Shop/Myprofile"), 650);
    } catch (err) {
      console.error(err);
      showSnack("Failed to update profile", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box >
        {/* Header (same look as MyProfile) */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              ACCOUNT
            </Typography>
            <Typography className={Styles.title}>Edit Profile</Typography>
            <Typography className={Styles.subtitle}>
              Update your shop name, email and location
            </Typography>
          </Box>

          <Button
            className={Styles.backBtn}
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/Shop/Myprofile")}
            type="button"
          >
            Back
          </Button>
        </Box>

        {/* Body */}
        {loading ? (
          <Box className={Styles.loading}>
            <CircularProgress />
            <Typography className={Styles.loadingText}>Loading profile...</Typography>
          </Box>
        ) : (
          <Box className={Styles.body}>
            {/* Left Preview Card (like MyProfile left photo card) */}
            <Box className={Styles.previewBox}>
              <Box className={Styles.previewIconRing}>
                <div className={Styles.previewIconInner}>
                  <StorefrontIcon className={Styles.previewIcon} />
                </div>
              </Box>

              <Typography className={Styles.previewTitle}>
                {name?.trim() || "Shop"}
              </Typography>

              <Typography className={Styles.previewSub}>
                {email?.trim() || "shop@example.com"}
              </Typography>

              <Box className={Styles.previewMeta}>
                <div className={Styles.previewPill}>
                  <LocationOnIcon className={Styles.pillIcon} />
                  <span>{location?.trim() || "Location"}</span>
                </div>
              </Box>
            </Box>

            {/* Right Form Card (like MyProfile details) */}
            <Box className={Styles.details}>
              <Box className={Styles.formGrid}>
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <StorefrontIcon />
                  </Box>
                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>Shop Name</Typography>
                    <TextField
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter shop name"
                      className={Styles.input}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <StorefrontIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>

                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <EmailIcon />
                  </Box>
                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>Email</Typography>
                    <TextField
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter email"
                      className={Styles.input}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <EmailIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>

                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <LocationOnIcon />
                  </Box>
                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>Location</Typography>
                    <TextField
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Enter location"
                      className={Styles.input}
                      fullWidth
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LocationOnIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>
              </Box>

              {/* Actions (same button styles as MyProfile) */}
              <Box className={Styles.actions}>
                <Button
                  onClick={handlesubmit}
                  disabled={saving}
                  startIcon={saving ? null : <SaveIcon />}
                  className={Styles.primaryBtn}
                  type="button"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </Button>

                <Button
                  onClick={handleGet}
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

export default Editprofile;