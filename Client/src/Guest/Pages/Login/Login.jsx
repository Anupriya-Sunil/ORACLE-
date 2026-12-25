import React, { useEffect, useState } from "react";
import Styles from "./Login.module.css";
import axios from "axios";
import { useNavigate, Link } from "react-router";

import {
  Alert,
  Snackbar,
  IconButton,
  InputAdornment,
  TextField,
  CircularProgress,
  Tooltip,
} from "@mui/material";

import { Visibility, VisibilityOff } from "@mui/icons-material";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [theme, setTheme] = useState("light");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // load theme (same logic as Dashboard)
  useEffect(() => {
    const saved = localStorage.getItem("guestTheme");
    const t = saved || "light";
    setTheme(t);
    document.documentElement.setAttribute("data-theme", t);
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("guestTheme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const showMsg = (message, severity = "success") =>
    setSnackbar({ open: true, message, severity });

  const closeMsg = () => setSnackbar((s) => ({ ...s, open: false }));

  const validate = () => {
    if (!email.trim()) return "Please enter email/username";
    if (!password.trim()) return "Please enter password";
    return null;
  };

  const handlesubmit = async () => {
    const err = validate();
    if (err) return showMsg(err, "error");

    try {
      setLoading(true);

      const payload = { email, password };

      const res = await axios.post("http://127.0.0.1:8000/Login/", payload);

      const { role, id } = res.data || {};
      if (!role || !id) {
        showMsg("Invalid server response!", "error");
        return;
      }

      if (role === "shop") {
        sessionStorage.setItem("sid", id);
        showMsg("Login success! Redirecting...", "success");
        setTimeout(() => navigate("/shop/"), 500);
      } else if (role === "admin") {
        sessionStorage.setItem("aid", id);
        showMsg("Login success! Redirecting...", "success");
        setTimeout(() => navigate("/Admin/"), 500);
      } else {
        showMsg("Invalid role!", "error");
      }

      setEmail("");
      setPassword("");
    } catch (e) {
      showMsg("Invalid email/password", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className={Styles.main}>
        {/* top bar */}
        <div className={Styles.topbar}>
          <Link to="/" className={Styles.brand}>
            <span className={Styles.brandIcon}>⚡</span>
            <span className={Styles.brandText}>ORACLE</span>
          </Link>

          <Tooltip title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            <button className={Styles.themeBtn} onClick={toggleTheme} type="button">
              {theme === "light" ? "🌙 Dark" : "☀ Light"}
            </button>
          </Tooltip>
        </div>

        <div className={Styles.card}>
          {/* LEFT SIDE */}
          <div className={Styles.Loginleft}>
            <div className={Styles.leftBadge}>AI Forecasting Platform</div>
            <h2>WELCOME TO ORACLE</h2>
            <p>
              Upload past sales data, predict future sales with simple ML, and view results
              with clean charts and insights.
            </p>

            <div className={Styles.leftStats}>
              <div className={Styles.statBox}>
                <h3>98%</h3>
                <span>Accuracy</span>
              </div>
              <div className={Styles.statBox}>
                <h3>2x</h3>
                <span>Faster</span>
              </div>
              <div className={Styles.statBox}>
                <h3>24/7</h3>
                <span>Cloud</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className={Styles.Loginright}>
            <h2>USER LOGIN</h2>
            <p className={Styles.subText}>Enter your credentials to continue</p>

            {/* Email */}
            <div className={Styles.field}>
              <TextField
                fullWidth
                size="small"
                label="Email / Username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handlesubmit()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <span className={Styles.emoji}>👤</span>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "14px",
                    background: "var(--surface2)",
                    fontWeight: 800,
                  },
                }}
              />
            </div>

            {/* Password */}
            <div className={Styles.field}>
              <TextField
                fullWidth
                size="small"
                label="Password"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handlesubmit()}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <span className={Styles.emoji}>🔒</span>
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPass((s) => !s)} edge="end">
                        {showPass ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "14px",
                    background: "var(--surface2)",
                    fontWeight: 800,
                  },
                }}
              />
            </div>

            <div className={Styles.options}>
              <label className={Styles.remember}>
                <input type="checkbox" />
                Remember
              </label>
            
            </div>

            <button
              className={Styles.loginBtn}
              onClick={handlesubmit}
              disabled={loading}
              type="button"
            >
              {loading ? (
                <span className={Styles.loadingRow}>
                  <CircularProgress size={18} thickness={4} sx={{ color: "#fff" }} />
                  Logging in...
                </span>
              ) : (
                "LOGIN"
              )}
            </button>

            <div className={Styles.bottomLine}>
              <span>New here?</span>
              <button className={Styles.linkBtn} type="button">
                Create Account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3200}
        onClose={closeMsg}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert onClose={closeMsg} severity={snackbar.severity} variant="filled">
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default Login;