import React, { useEffect, useState } from "react";
import Styles from "./Changepassword.module.css";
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
  IconButton,
} from "@mui/material";

import LockIcon from "@mui/icons-material/Lock";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const API = "http://127.0.0.1:8000";

const Changepassword = () => {
  const navigate = useNavigate();
  const sid = sessionStorage.getItem("sid");

  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [snack, setSnack] = useState({ open: false, msg: "", severity: "success" });
  const showSnack = (msg, severity = "success") => setSnack({ open: true, msg, severity });
  const closeSnack = () => setSnack((s) => ({ ...s, open: false }));

  const resetForm = () => {
    setOldPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleGet = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/ShopGetById/${sid}`);
      setShop(res.data?.shopdata || null);
    } catch (err) {
      console.error(err);
      showSnack("Failed to load profile", "error");
      setShop(null);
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
    if (!oldPassword.trim()) return "Please enter old password";
    if (!newPassword.trim()) return "Please enter new password";
    if (newPassword.length < 6) return "New password must be at least 6 characters";
    if (newPassword !== confirmPassword) return "New password and confirm password do not match";
    if (oldPassword === newPassword) return "New password must be different from old password";
    return null;
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) return showSnack(err, "error");

    try {
      setSaving(true);

      // ✅ Recommended: validate old password in backend
      // Your backend should check oldPassword and update password securely.
      const payload = {
        oldPassword,
        newPassword,
      };

      const res = await axios.put(`${API}/ChangePassword/${sid}`, payload);
      showSnack(res.data?.msg || "Password changed successfully!", "success");

      resetForm();
      setTimeout(() => navigate("/Shop/Myprofile"), 700);
    } catch (err) {
      console.error(err);
      showSnack(err?.response?.data?.msg || "Failed to change password", "error");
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
              ACCOUNT
            </Typography>
            <Typography className={Styles.title}>Change Password</Typography>
            <Typography className={Styles.subtitle}>
              Update your password securely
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
            <Typography className={Styles.loadingText}>Loading...</Typography>
          </Box>
        ) : (
          <Box className={Styles.body}>
            {/* Left Preview (like MyProfile photo card) */}
            <Box className={Styles.previewBox}>
              <Box className={Styles.previewIconRing}>
                <div className={Styles.previewIconInner}>
                  <LockIcon className={Styles.previewIcon} />
                </div>
              </Box>

              <Typography className={Styles.previewTitle}>
                {shop?.shop_name || "Shop"}
              </Typography>

              <Typography className={Styles.previewSub}>
                {shop?.shop_email || "shop@example.com"}
              </Typography>

              <Box className={Styles.previewHint}>
                <VerifiedUserIcon className={Styles.hintIcon} />
                <Typography className={Styles.hintText}>
                  Use a strong password with letters & numbers
                </Typography>
              </Box>
            </Box>

            {/* Right Form */}
            <Box className={Styles.details}>
              <Box className={Styles.formGrid}>
                {/* Old password */}
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <VpnKeyIcon />
                  </Box>
                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>Old Password</Typography>
                    <TextField
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      placeholder="Enter old password"
                      className={Styles.input}
                      fullWidth
                      type={showOld ? "text" : "password"}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <VpnKeyIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowOld((s) => !s)}
                              edge="end"
                              className={Styles.eyeBtn}
                            >
                              {showOld ? <VisibilityOffIcon /> : <VisibilityIcon />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>

                {/* New password */}
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <LockIcon />
                  </Box>
                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>New Password</Typography>
                    <TextField
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                      className={Styles.input}
                      fullWidth
                      type={showNew ? "text" : "password"}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <LockIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowNew((s) => !s)}
                              edge="end"
                              className={Styles.eyeBtn}
                            >
                              {showNew ? <VisibilityOffIcon /> : <VisibilityIcon />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Box>
                </Box>

                {/* Confirm password */}
                <Box className={Styles.fieldCard}>
                  <Box className={Styles.iconWrap}>
                    <VerifiedUserIcon />
                  </Box>
                  <Box className={Styles.fieldContent}>
                    <Typography className={Styles.label}>Confirm Password</Typography>
                    <TextField
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm new password"
                      className={Styles.input}
                      fullWidth
                      type={showConfirm ? "text" : "password"}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <VerifiedUserIcon className={Styles.inputIcon} />
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowConfirm((s) => !s)}
                              edge="end"
                              className={Styles.eyeBtn}
                            >
                              {showConfirm ? <VisibilityOffIcon /> : <VisibilityIcon />}
                            </IconButton>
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
                  onClick={handleSubmit}
                  disabled={saving}
                  startIcon={saving ? null : <SaveIcon />}
                  className={Styles.primaryBtn}
                  type="button"
                >
                  {saving ? "Saving..." : "Change Password"}
                </Button>

                <Button
                  onClick={resetForm}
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

export default Changepassword;