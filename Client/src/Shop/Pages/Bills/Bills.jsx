import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router";
import Styles from "./Bills.module.css";

import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  Divider,
  CircularProgress,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
} from "@mui/material";

import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import PrintIcon from "@mui/icons-material/Print";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import StorefrontIcon from "@mui/icons-material/Storefront";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import EventIcon from "@mui/icons-material/Event";
import CreditScoreIcon from "@mui/icons-material/CreditScore";
import LocationOnIcon from "@mui/icons-material/LocationOn";

const API = "http://127.0.0.1:8000";

const Bills = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const printRef = useRef(null);

  const [booking, setBooking] = useState(null);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [billNo, setBillNo] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBill();
    generateBillNo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadBill = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/bills/${id}/`);
      const b = res.data?.bookings?.[0] || null;
      const c = res.data?.carts || [];
      setBooking(b);
      setItems(c);

      let sum = 0;
      c.forEach((item) => {
        sum += Number(item.bookingitem_qty) * Number(item.bookingitem_price);
      });
      setTotal(sum);
    } catch (e) {
      console.error(e);
      setBooking(null);
      setItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const generateBillNo = () => {
    const random = Math.floor(100000 + Math.random() * 900000);
    const date = new Date().getTime().toString().slice(-4);
    setBillNo(`INV-${random}-${date}`);
  };

  const shop = useMemo(() => items?.[0] || null, [items]);

  // ✅ Print only invoice area (cleaner than replacing body HTML)
  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <Box className={Styles.page}>
        <Paper className={Styles.card}>
          <Box className={Styles.loading}>
            <CircularProgress />
            <Typography sx={{ fontWeight: 800, color: "var(--color-text-secondary)" }}>
              Loading invoice...
            </Typography>
          </Box>
        </Paper>
      </Box>
    );
  }

  if (!booking) {
    return (
      <Box className={Styles.page}>
        <Paper className={Styles.card}>
          <Box className={Styles.header}>
            <Box>
              <Typography className={Styles.badge}>
                <span className={Styles.dot} />
                INVOICE
              </Typography>
              <Typography className={Styles.title}>Bills</Typography>
              <Typography className={Styles.subtitle}>Invoice not found</Typography>
            </Box>

            <Button
              onClick={() => navigate(-1)}
              className={Styles.ghostBtn}
              startIcon={<ArrowBackIosNewIcon />}
            >
              Back
            </Button>
          </Box>

          <Box className={Styles.empty}>
            <Typography sx={{ fontWeight: 900 }}>Invoice not found</Typography>
            <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 700 }}>
              Please try again.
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
              INVOICE
            </Typography>

            <Typography className={Styles.title}>🧾 Invoice</Typography>
            <Typography className={Styles.subtitle}>
              View, print and share billing details
            </Typography>
          </Box>

          <Box className={Styles.headerActions}>
            <Button
              onClick={() => navigate(-1)}
              className={Styles.ghostBtn}
              startIcon={<ArrowBackIosNewIcon />}
            >
              Back
            </Button>

            <Button
              onClick={handlePrint}
              className={Styles.primaryBtn}
              startIcon={<PrintIcon />}
            >
              Print Bill
            </Button>
          </Box>
        </Box>

        {/* PRINT AREA */}
        <Box ref={printRef} className={Styles.printArea}>
          {/* Top strip */}
          <Box className={Styles.topStrip}>
            <Box className={Styles.invoiceMark}>
              <ReceiptLongIcon />
            </Box>

            <Box>
              <Typography className={Styles.invoiceTitle}>INVOICE</Typography>
              <Typography className={Styles.invoiceMeta}>
                Bill No: <span className={Styles.metaStrong}>{billNo}</span>
              </Typography>
              <Typography className={Styles.invoiceMeta}>
                Date: <span className={Styles.metaStrong}>{booking?.booking_date || "-"}</span>
              </Typography>
            </Box>

            <Chip
              icon={<CreditScoreIcon />}
              label="PAID"
              className={Styles.paidChip}
            />
          </Box>

          <Divider className={Styles.divider} />

          {/* Shop details */}
          {shop && (
            <Box className={Styles.section}>
              <Typography className={Styles.sectionTitle}>Shop Details</Typography>

              <Box className={Styles.infoGrid}>
                <Box className={Styles.infoCard}>
                  <Box className={Styles.iconWrap}>
                    <StorefrontIcon />
                  </Box>
                  <Box>
                    <Typography className={Styles.label}>Shop Name</Typography>
                    <Typography className={Styles.value}>
                      {shop.shopproduct__shop__shop_name || "-"}
                    </Typography>
                  </Box>
                </Box>

                <Box className={Styles.infoCard}>
                  <Box className={Styles.iconWrap}>
                    <LocationOnIcon />
                  </Box>
                  <Box>
                    <Typography className={Styles.label}>Location</Typography>
                    <Typography className={Styles.value}>
                      {shop.shopproduct__shop__shop_location || "-"}
                    </Typography>
                  </Box>
                </Box>

                <Box className={Styles.infoCard}>
                  <Box className={Styles.iconWrap}>
                    <PhoneIcon />
                  </Box>
                  <Box>
                    <Typography className={Styles.label}>Contact</Typography>
                    <Typography className={Styles.value}>
                      {shop.shopproduct__shop__shop_contact || "-"}
                    </Typography>
                  </Box>
                </Box>

                <Box className={Styles.infoCard}>
                  <Box className={Styles.iconWrap}>
                    <EmailIcon />
                  </Box>
                  <Box>
                    <Typography className={Styles.label}>Email</Typography>
                    <Typography className={Styles.value}>
                      {shop.shopproduct__shop__shop_email || "-"}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          )}

          {/* Customer + Bill info */}
          <Box className={Styles.section}>
            <Typography className={Styles.sectionTitle}>Customer & Bill Info</Typography>

            <Box className={Styles.twoCol}>
              <Box className={Styles.panel}>
                <Typography className={Styles.panelTitle}>Customer Details</Typography>

                <Box className={Styles.rowLine}>
                  <Box className={Styles.miniIcon}><PersonIcon /></Box>
                  <Typography className={Styles.rowText}>
                    <span className={Styles.rowLabel}>Name:</span>{" "}
                    {booking?.customer__customer_name || "-"}
                  </Typography>
                </Box>

                <Box className={Styles.rowLine}>
                  <Box className={Styles.miniIcon}><PhoneIcon /></Box>
                  <Typography className={Styles.rowText}>
                    <span className={Styles.rowLabel}>Contact:</span>{" "}
                    {booking?.customer__customer_contact || "-"}
                  </Typography>
                </Box>
              </Box>

              <Box className={Styles.panel}>
                <Typography className={Styles.panelTitle}>Bill Information</Typography>

                <Box className={Styles.rowLine}>
                  <Box className={Styles.miniIcon}><ReceiptLongIcon /></Box>
                  <Typography className={Styles.rowText}>
                    <span className={Styles.rowLabel}>Bill No:</span> {billNo}
                  </Typography>
                </Box>

                <Box className={Styles.rowLine}>
                  <Box className={Styles.miniIcon}><EventIcon /></Box>
                  <Typography className={Styles.rowText}>
                    <span className={Styles.rowLabel}>Date:</span>{" "}
                    {booking?.booking_date || "-"}
                  </Typography>
                </Box>

                <Box className={Styles.rowLine}>
                  <Box className={Styles.miniIcon}><CreditScoreIcon /></Box>
                  <Typography className={Styles.rowText}>
                    <span className={Styles.rowLabel}>Status:</span> Paid
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Items table */}
          <Box className={Styles.section}>
            <Typography className={Styles.sectionTitle}>Items</Typography>

            <TableContainer className={Styles.tableWrap}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell className={Styles.th}>SI</TableCell>
                    <TableCell className={Styles.th}>Product</TableCell>
                    <TableCell className={Styles.th} align="right">Qty</TableCell>
                    <TableCell className={Styles.th} align="right">Price</TableCell>
                    <TableCell className={Styles.th} align="right">Total</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {items.map((item, index) => {
                    const qty = Number(item.bookingitem_qty) || 0;
                    const price = Number(item.bookingitem_price) || 0;
                    const lineTotal = qty * price;

                    return (
                      <TableRow key={index} hover>
                        <TableCell className={Styles.td}>{index + 1}</TableCell>
                        <TableCell className={Styles.td}>
                          {item.shopproduct__product__product_name || "-"}
                        </TableCell>
                        <TableCell className={Styles.td} align="right">{qty}</TableCell>
                        <TableCell className={Styles.td} align="right">₹{price}</TableCell>
                        <TableCell className={Styles.td} align="right">₹{lineTotal}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            <Box className={Styles.totalBar}>
              <Typography className={Styles.totalLabel}>Grand Total</Typography>
              <Typography className={Styles.totalValue}>₹{total}</Typography>
            </Box>

            <Typography className={Styles.thanks}>
              Thank you for shopping with us ❤️
            </Typography>
          </Box>
        </Box>
    </Box>
  );
};

export default Bills;