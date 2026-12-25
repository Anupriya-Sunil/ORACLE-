import React, { useEffect, useState } from "react";
import Styles from "./Myprofile.module.css";
import axios from "axios";
import { Link } from "react-router";
import { Box, Paper, Typography, Chip, Button, CircularProgress } from "@mui/material";
import StorefrontIcon from "@mui/icons-material/Storefront";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import EditIcon from "@mui/icons-material/Edit";
import LockIcon from "@mui/icons-material/Lock";

const API = "http://127.0.0.1:8000";

const Myprofile = () => {
  const [myprofile, setMyprofile] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleGet = async () => {
    try {
      setLoading(true);
      const sid = sessionStorage.getItem("sid");
      const res = await axios.get(`${API}/ShopGetById/${sid}`);
      setMyprofile(res.data?.shopdata || null);
    } catch (err) {
      console.error(err);
      setMyprofile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleGet();
  }, []);

  if (loading) {
    return (
      <Box className={Styles.page}>
        <Paper className={Styles.card}>
          <Box className={Styles.loading}>
            <CircularProgress />
            <Typography sx={{ fontWeight: 800, color: "var(--color-text-secondary)" }}>
              Loading profile...
            </Typography>
          </Box>
        </Paper>
      </Box>
    );
  }

  return (
    <Box >
        {/* Header */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              ACCOUNT
            </Typography>
            <Typography className={Styles.title}>My Profile</Typography>
            <Typography className={Styles.subtitle}>
              View and manage your shop details
            </Typography>
          </Box>
        </Box>

        {/* Body */}
        {!myprofile ? (
          <Box className={Styles.empty}>
            <Typography sx={{ fontWeight: 900 }}>Profile not found</Typography>
            <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 700 }}>
              Please login again.
            </Typography>
          </Box>
        ) : (
          <Box className={Styles.body}>
            {/* Left Photo */}
            <Box className={Styles.photoBox}>
              <Box className={Styles.photoRing}>
                <img
                  className={Styles.photo}
                  src={myprofile.shop_photo ? `${API}/${myprofile.shop_photo}` : "https://i.pravatar.cc/300"}
                  alt="shop"
                  onError={(e) => (e.currentTarget.src = "https://i.pravatar.cc/300")}
                />
              </Box>

              <Typography className={Styles.name}>
                {myprofile.shop_name || "Shop"}
              </Typography>

              <Chip
                label="Shop Account"
                className={Styles.typeChip}
                icon={<StorefrontIcon />}
              />
            </Box>

            {/* Right Details */}
            <Box className={Styles.details}>
              <Box className={Styles.infoGrid}>
                <Box className={Styles.infoCard}>
                  <Box className={Styles.iconWrap}>
                    <StorefrontIcon />
                  </Box>
                  <Box>
                    <Typography className={Styles.label}>Shop Name</Typography>
                    <Typography className={Styles.value}>{myprofile.shop_name}</Typography>
                  </Box>
                </Box>

                <Box className={Styles.infoCard}>
                  <Box className={Styles.iconWrap}>
                    <LocationOnIcon />
                  </Box>
                  <Box>
                    <Typography className={Styles.label}>Location</Typography>
                    <Typography className={Styles.value}>{myprofile.shop_location}</Typography>
                  </Box>
                </Box>

                <Box className={Styles.infoCard}>
                  <Box className={Styles.iconWrap}>
                    <EmailIcon />
                  </Box>
                  <Box>
                    <Typography className={Styles.label}>Email</Typography>
                    <Typography className={Styles.value}>{myprofile.shop_email}</Typography>
                  </Box>
                </Box>
              </Box>

              {/* Actions */}
              <Box className={Styles.actions}>
                <Button
                  component={Link}
                  to="/Shop/Editprofile"
                  startIcon={<EditIcon />}
                  className={Styles.primaryBtn}
                >
                  Update Profile
                </Button>

                <Button
                  component={Link}
                  to="/Shop/ChangePassword"
                  startIcon={<LockIcon />}
                  className={Styles.ghostBtn}
                >
                  Change Password
                </Button>
              </Box>
            </Box>
          </Box>
        )}
    </Box>
  );
};

export default Myprofile;