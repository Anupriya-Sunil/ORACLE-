import React, { useMemo, useState } from "react";
import {
  Avatar,
  Popover,
  IconButton,
  Badge,
  MenuList,
  MenuItem,
  Divider,
  Typography,
  Box,
  Tooltip,
} from "@mui/material";
import {
  DarkMode,
  LightMode,
  Notifications,
  Settings,
  Person,
  Dashboard,
  Logout,
  Bolt,
} from "@mui/icons-material";
import { motion } from "framer-motion";
import Styles from "./Navbar.module.css";
import { useNavigate } from "react-router";
import { useTheme } from "../../../context/ThemeContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  const [anchorEl, setAnchorEl] = useState(null);
  const notifications = 3;

  const handleAvatarClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const open = Boolean(anchorEl);
  const id = open ? "user-popover" : undefined;

  const logout = () => {
    sessionStorage.removeItem("aid");
    navigate("/Guest/Login");
  };

  const menuItems = useMemo(
    () => [
      { icon: <Dashboard className={Styles.icon} />, label: "Dashboard", action: () => navigate("/Admin/Dashboard") },
      { icon: <Person className={Styles.icon} />, label: "Profile", action: () => navigate("/Admin/Profile") },
      { icon: <Settings className={Styles.icon} />, label: "Settings", action: () => navigate("/Admin/Settings") },
      { icon: <Logout className={Styles.icon} />, label: "Logout", action: logout },
    ],
    [navigate]
  );

  const adminName = sessionStorage.getItem("adminName") || "Admin";
  const adminEmail = sessionStorage.getItem("adminEmail") || "admin@example.com";

  return (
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

        <h1 className={Styles.titleText}>Dashboard</h1>
      </div>

      {/* RIGHT */}
      <div className={Styles.controls}>
        {/* Notifications */}
        <Tooltip title="Notifications">
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}>
            <IconButton
              className={Styles.notificationBtn}
              sx={{
                backgroundColor: "var(--color-primary-light)",
                "&:hover": { backgroundColor: "var(--color-primary)" },
              }}
            >
              <Badge
                badgeContent={notifications}
                max={9}
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: "var(--color-error)",
                    color: "var(--color-text-on-primary)",
                  },
                }}
              >
                <Notifications sx={{ color: "var(--color-primary)" }} />
              </Badge>
            </IconButton>
          </motion.div>
        </Tooltip>

        {/* Theme toggle */}
        <Tooltip title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
          <motion.button
            onClick={toggleTheme}
            className={Styles.themeBtn}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 26 }}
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

        {/* Avatar + Popover */}
        <Tooltip title="Account">
          <motion.div
            className={Styles.avatarContainer}
            onClick={handleAvatarClick}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={Styles.userInfo}>
              <span className={Styles.userName}>{adminName}</span>
              <span className={Styles.userRole}>Administrator</span>
            </div>

            <Avatar
              className={Styles.avatar}
              sx={{
                border: "3px solid var(--color-primary)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              {adminName?.[0]?.toUpperCase() || "A"}
            </Avatar>
          </motion.div>
        </Tooltip>
      </div>

      {/* Popover */}
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          className: Styles.popoverMenu,
          sx: {
            minWidth: 220,
            maxWidth: 280,
            backgroundColor: "var(--color-surface)",
            border: "1px solid var(--color-border)",
          },
        }}
        slotProps={{ root: { style: { zIndex: 1200 } } }}
      >
        <MenuList sx={{ p: 0 }}>
          <Box
            sx={{
              px: 2,
              py: 1.5,
              background:
                "linear-gradient(135deg, var(--color-primary), var(--color-secondary))",
            }}
          >
            <Typography
              variant="subtitle1"
              fontWeight="bold"
              sx={{ color: "var(--color-text-on-primary)" }}
            >
              {adminName}
            </Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.9)" }}>
              {adminEmail}
            </Typography>
          </Box>

          <Divider sx={{ borderColor: "var(--color-divider)" }} />

          {menuItems.map((item, index) => (
            <React.Fragment key={item.label}>
              <MenuItem
                onClick={() => {
                  item.action();
                  handleClose();
                }}
                className={Styles.menuItem}
                sx={{
                  color: "var(--color-text-primary)",
                  "&:hover": {
                    backgroundColor: "var(--color-primary-light)",
                    color: "var(--color-primary-dark)",
                    transform: "translateX(4px)",
                    transition: "all var(--transition-speed) var(--transition-easing)",
                  },
                }}
              >
                {item.icon}
                <Typography variant="body2">{item.label}</Typography>
              </MenuItem>

              {index === menuItems.length - 2 && (
                <Divider sx={{ borderColor: "var(--color-divider)" }} />
              )}
            </React.Fragment>
          ))}
        </MenuList>
      </Popover>
    </motion.div>
  );
};

export default Navbar;