import React from "react";
import {
  Box,
  Paper,
  Typography,
  CardMedia,
  Chip,
} from "@mui/material";

import StorefrontIcon from "@mui/icons-material/Storefront";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import PeopleIcon from "@mui/icons-material/People";

import Styles from "./Dashboard.module.css";

const Dashboard = () => {
  const shopName = "My Shop"; // later get from API or session

  return (
    <Box className={Styles.page}>
      <Paper className={Styles.card}>
        {/* Header */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              DASHBOARD
            </Typography>

            <Typography className={Styles.title}>
              Welcome back, {shopName} 👋
            </Typography>

            <Typography className={Styles.subtitle}>
              Manage your products, bookings and customers easily.
            </Typography>
          </Box>

          <Chip
            icon={<StorefrontIcon />}
            label="Shop Panel"
            className={Styles.typeChip}
          />
        </Box>

        {/* Stats Section */}
        <Box className={Styles.stats}>
          <Box className={Styles.statCard}>
            <ShoppingCartIcon />
            <div>
              <Typography className={Styles.statLabel}>Bookings</Typography>
              <Typography className={Styles.statValue}>12</Typography>
            </div>
          </Box>

          <Box className={Styles.statCard}>
            <Inventory2Icon />
            <div>
              <Typography className={Styles.statLabel}>Products</Typography>
              <Typography className={Styles.statValue}>34</Typography>
            </div>
          </Box>

          <Box className={Styles.statCard}>
            <PeopleIcon />
            <div>
              <Typography className={Styles.statLabel}>Customers</Typography>
              <Typography className={Styles.statValue}>18</Typography>
            </div>
          </Box>
        </Box>

        {/* Hero Animation */}
      
      </Paper>
    </Box>
  );
};

export default Dashboard;