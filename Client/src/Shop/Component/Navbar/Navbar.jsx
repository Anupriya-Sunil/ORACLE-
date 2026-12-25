import React, { useEffect, useMemo, useState } from "react";
import Styles from "./Navbar.module.css";
import { Link, useLocation, useNavigate } from "react-router";
import { Avatar, Badge, IconButton, Tooltip } from "@mui/material";
import {
  DarkMode,
  LightMode,
  Notifications,
  Bolt,
  Logout,
  House,
  AccountCircle,
  Dashboard,
  ContactSupport,
} from "@mui/icons-material";
import { motion } from "framer-motion";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [theme, setTheme] = useState("light");
  const [notifications] = useState(3);

  // ✅ Load theme once
  useEffect(() => {
    const saved = localStorage.getItem("appTheme") || "light";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  // ✅ Toggle theme
  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("appTheme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  const logout = () => {
    sessionStorage.removeItem("sid");
    navigate("/Guest/Login");
  };

  const menu = useMemo(
    () => [
      { label: "Dashboard", path: "/Shop/", icon: <House /> },
      { label: "MyProfile", path: "/Shop/MyProfile", icon: <AccountCircle /> },
      { label: "Shopproduct", path: "/Shop/Shopproduct", icon: <Dashboard /> },
      { label: "Booking", path: "/Shop/Booking", icon: <Dashboard /> },
      { label: "Customer", path: "/Shop/Customer", icon: <Dashboard /> },
      { label: "Complaint", path: "/Shop/Complaint", icon: <ContactSupport /> },
    ],
    []
  );

  const isActive = (path) => {
    const p = location.pathname;
    if (path === "/Shop/") return p === "/Shop" || p === "/Shop/";
    return p === path;
  };

  const shopName = sessionStorage.getItem("shopName") || "Shop";
  const shopEmail = sessionStorage.getItem("shopEmail") || "shop@example.com";

  return (
    <>
      <motion.div
        className={Styles.container}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 110, damping: 18 }}
      >
        {/* LEFT */}
        <div className={Styles.titleContainer}>
          <motion.div
            className={Styles.titleIcon}
            animate={{ rotate: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
          >
            <Bolt sx={{ fontSize: 26, color: "var(--color-primary)" }} />
          </motion.div>

          <h1 className={Styles.titleText}>Shop Panel</h1>
        </div>

        {/* CENTER MENU */}
        <div className={Styles.links}>
          {menu.map((m) => (
            <Link
              key={m.path}
              to={m.path}
              className={`${Styles.navLink} ${isActive(m.path) ? Styles.active : ""}`}
            >
              <span className={Styles.navIcon}>{m.icon}</span>
              <span className={Styles.navText}>{m.label}</span>
            </Link>
          ))}
        </div>

        {/* RIGHT */}
        <div className={Styles.controls}>
          {/* Notifications */}
         

          {/* Theme toggle */}
          <Tooltip title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            <motion.button
              onClick={toggleTheme}
              className={Styles.themeBtn}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 26 }}
              type="button"
            >
              {theme === "light" ? (
                <>
                  <DarkMode className={Styles.themeIcon} />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <LightMode className={Styles.themeIcon} />
                  <span>Light Mode</span>
                </>
              )}
            </motion.button>
          </Tooltip>

          {/* User */}
          <div className={Styles.avatarContainer}>
            <div className={Styles.userInfo}>
              <span className={Styles.userName}>{shopName}</span>
              <span className={Styles.userRole}>{shopEmail}</span>
            </div>

            <Avatar
              className={Styles.avatar}
              sx={{
                border: "3px solid var(--color-primary)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              {shopName?.[0]?.toUpperCase() || "S"}
            </Avatar>
          </div>

          {/* Logout */}
          <Tooltip title="Logout">
            <IconButton onClick={logout} className={Styles.logoutIcon}>
              <Logout />
            </IconButton>
          </Tooltip>
        </div>
      </motion.div>

      {/* spacer for fixed navbar */}
      <div className={Styles.spacer} />
    </>
  );
};

export default Navbar;