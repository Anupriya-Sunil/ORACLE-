import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Box, CardMedia } from "@mui/material";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import HouseIcon from "@mui/icons-material/House";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import PlaceIcon from "@mui/icons-material/Place";
import CategoryIcon from "@mui/icons-material/Category";
import BrandingWatermarkIcon from "@mui/icons-material/BrandingWatermark";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AddBusinessIcon from "@mui/icons-material/AddBusiness";

import Styles from "./Sidebar.module.css";

const Sidebar = ({ isMobileOpen, onClose }) => {
  const location = useLocation();
  const [activeKey, setActiveKey] = useState("");

  const menuItems = useMemo(
    () => [
      { key: "HOME", path: "/Admin/", label: "HOME", icon: <HouseIcon className={Styles.menuIcon} /> },
      { key: "District", path: "/Admin/District", label: "District", icon: <PlaceIcon className={Styles.menuIcon} /> },
      { key: "Place", path: "/Admin/Place", label: "Place", icon: <PlaceIcon className={Styles.menuIcon} /> },
      { key: "Category", path: "/Admin/Category", label: "Category", icon: <CategoryIcon className={Styles.menuIcon} /> },
      { key: "Brand", path: "/Admin/Brand", label: "Brand", icon: <BrandingWatermarkIcon className={Styles.menuIcon} /> },
      { key: "Product", path: "/Admin/Product", label: "Product", icon: <ShoppingCartIcon className={Styles.menuIcon} /> },
      { key: "Shop", path: "/Admin/Shop", label: "Shop", icon: <AddBusinessIcon className={Styles.menuIcon} /> },
      { key: "ViewComplaint", path: "/Admin/Viewcomplaint", label: "View Complaint", icon: <AccountCircleIcon className={Styles.menuIcon} /> },
    ],
    []
  );

  // Active item highlight (supports nested routes)
  useEffect(() => {
    const current = menuItems.find((item) => location.pathname.startsWith(item.path));
    setActiveKey(current ? current.key : "");
  }, [location.pathname, menuItems]);

  const containerVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -18 },
    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 110 } },
    hover: { scale: 1.02, transition: { type: "spring", stiffness: 420, damping: 14 } },
  };

  const sidebarClasses = `${Styles.sidebarContainer} ${isMobileOpen ? Styles.open : ""}`;

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && <div className={`${Styles.overlay} ${Styles.open}`} onClick={onClose} />}

      <motion.aside
        className={sidebarClasses}
        initial={false}
        animate={{ x: isMobileOpen ? 0 : window.innerWidth <= 768 ? -280 : 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
      >
        {/* Header */}
        <motion.div
          className={Styles.sidebarHeader}
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          

          <div className={Styles.adminInfo}>
            <div className={Styles.adminAvatar}>
              <span className={Styles.avatarText}>A</span>
            </div>
            <div className={Styles.adminDetails}>
              <h3 className={Styles.adminName}>Admin Panel</h3>
              <p className={Styles.adminRole}>Management Dashboard</p>
            </div>
          </div>
        </motion.div>

        {/* Menu */}
        <motion.ul className={Styles.menuList} variants={containerVariants} initial="hidden" animate="visible">
          <AnimatePresence>
            {menuItems.map((item, index) => (
              <motion.li
                key={item.key}
                className={Styles.menuItem}
                variants={itemVariants}
                whileHover="hover"
                custom={index}
              >
                <Link
                  to={item.path}
                  className={`${Styles.menuLink} ${activeKey === item.key ? Styles.active : ""}`}
                  onClick={() => {
                    setActiveKey(item.key);
                    if (window.innerWidth <= 768) onClose?.();
                  }}
                >
                  {item.icon}
                  <span className={Styles.menuText}>{item.label}</span>

                  {activeKey === item.key && (
                    <motion.div
                      layoutId="activeIndicator"
                      className={Styles.activeIndicator}
                      initial={false}
                      transition={{ type: "spring", stiffness: 520, damping: 34 }}
                    />
                  )}
                </Link>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {/* Footer */}
        <motion.div
          className={Styles.sidebarFooter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <p>© 2026 Admin Panel</p>
        </motion.div>
      </motion.aside>
    </>
  );
};

export default Sidebar;