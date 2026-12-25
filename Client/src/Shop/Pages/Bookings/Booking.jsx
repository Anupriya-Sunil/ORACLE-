import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Styles from "./Booking.module.css";

import {
  Box,
  Paper,
  Typography,
  Button,
  Chip,
  CircularProgress,
  TextField,
  InputAdornment,
  Divider,
} from "@mui/material";

import StorefrontIcon from "@mui/icons-material/Storefront";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import SearchIcon from "@mui/icons-material/Search";
import PersonIcon from "@mui/icons-material/Person";
import PhoneIcon from "@mui/icons-material/Phone";
import EventIcon from "@mui/icons-material/Event";
import InfoIcon from "@mui/icons-material/Info";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

const API = "http://127.0.0.1:8000";

const statusLabel = (s) => (s === 0 ? "Pending" : s === 1 ? "Accepted" : "Rejected");

const Booking = () => {
  const sid = sessionStorage.getItem("sid");

  const [bookings, setBookings] = useState([]);
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  const [bookingInfo, setBookingInfo] = useState(null);
  const [items, setItems] = useState([]);
  const [shopTotal, setShopTotal] = useState(0);

  const [loadingBookings, setLoadingBookings] = useState(true);
  const [loadingItems, setLoadingItems] = useState(false);

  // UX: search + filter
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all"); // all | pending | accepted | rejected

  const loadBookings = async () => {
    try {
      setLoadingBookings(true);
      const res = await axios.get(`${API}/shop_bookings/${sid}`);
      const list = res.data.bookings || [];
      setBookings(list);

      // Auto-open first booking (optional UX)
      if (list.length && !selectedBookingId) {
        setSelectedBookingId(list[0].booking_id);
        loadItems(list[0].booking_id);
      }
    } catch (err) {
      console.log(err);
      setBookings([]);
    } finally {
      setLoadingBookings(false);
    }
  };

  const loadItems = async (bid) => {
    try {
      setLoadingItems(true);
      const res = await axios.get(`${API}/shop_booking_items/${sid}/${bid}`);
      setBookingInfo(res.data.booking || null);
      setItems(res.data.items || []);
      setShopTotal(res.data.shop_total || 0);
    } catch (err) {
      console.log(err);
      setBookingInfo(null);
      setItems([]);
      setShopTotal(0);
    } finally {
      setLoadingItems(false);
    }
  };

  useEffect(() => {
    if (!sid) return;
    loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sid]);

  const filtered = useMemo(() => {
    const qq = q.trim().toLowerCase();

    return bookings.filter((b) => {
      const s = b.booking__booking_status;
      const passFilter =
        filter === "all" ||
        (filter === "pending" && s === 0) ||
        (filter === "accepted" && s === 1) ||
        (filter === "rejected" && s === 2);

      if (!passFilter) return false;

      if (!qq) return true;

      const name = (b.booking__customer__customer_name || "").toLowerCase();
      const phone = (b.booking__customer__customer_contact || "").toLowerCase();
      const date = (b.booking__booking_date || "").toLowerCase();

      return name.includes(qq) || phone.includes(qq) || date.includes(qq);
    });
  }, [bookings, q, filter]);

  const openBooking = (bid) => {
    setSelectedBookingId(bid);
    loadItems(bid);
  };

  const selectedRow = useMemo(
    () => bookings.find((x) => x.booking_id === selectedBookingId) || null,
    [bookings, selectedBookingId]
  );

  return (
    <Box >
        {/* Header */}
        <Box className={Styles.header}>
          <Box>
            <Typography className={Styles.badge}>
              <span className={Styles.dot} />
              BOOKINGS
            </Typography>
            <Typography className={Styles.title}>Customer Bookings</Typography>
            <Typography className={Styles.subtitle}>
              Search bookings, view cart items and totals
            </Typography>
          </Box>

          <Box className={Styles.headerRight}>
            <Chip
              icon={<StorefrontIcon />}
              label="Shop Panel"
              className={Styles.typeChip}
            />
            <Chip
              icon={<ShoppingBagIcon />}
              label={`${bookings.length} Total`}
              className={Styles.countChip}
            />
          </Box>
        </Box>

        {/* Toolbar */}
        <Box className={Styles.toolbar}>
          <TextField
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search customer / phone / date..."
            size="small"
            className={Styles.search}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
          />

          <Box className={Styles.filters}>
            <button
              className={`${Styles.filterPill} ${filter === "all" ? Styles.filterActive : ""}`}
              onClick={() => setFilter("all")}
              type="button"
            >
              All
            </button>
            <button
              className={`${Styles.filterPill} ${filter === "pending" ? Styles.filterActive : ""}`}
              onClick={() => setFilter("pending")}
              type="button"
            >
              Pending
            </button>
            <button
              className={`${Styles.filterPill} ${filter === "accepted" ? Styles.filterActive : ""}`}
              onClick={() => setFilter("accepted")}
              type="button"
            >
              Accepted
            </button>
            <button
              className={`${Styles.filterPill} ${filter === "rejected" ? Styles.filterActive : ""}`}
              onClick={() => setFilter("rejected")}
              type="button"
            >
              Rejected
            </button>
          </Box>
        </Box>

        {/* Body */}
        <Box className={Styles.body}>
          {/* LEFT: List */}
          <Box className={Styles.left}>
            <Box className={Styles.panelHead}>
              <Typography className={Styles.panelTitle}>Bookings List</Typography>
              <Chip
                icon={<InfoIcon />}
                label={`${filtered.length} Shown`}
                className={Styles.idChip}
              />
            </Box>

            {loadingBookings ? (
              <Box className={Styles.loading}>
                <CircularProgress />
                <Typography sx={{ fontWeight: 800, color: "var(--color-text-secondary)" }}>
                  Loading bookings...
                </Typography>
              </Box>
            ) : filtered.length === 0 ? (
              <Box className={Styles.empty}>
                <Typography sx={{ fontWeight: 900 }}>No results</Typography>
                <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 700 }}>
                  Try different search or status filter.
                </Typography>
              </Box>
            ) : (
              <Box className={Styles.list}>
                {filtered.map((b) => {
                  const active = selectedBookingId === b.booking_id;
                  const s = b.booking__booking_status;

                  return (
                    <button
                      key={b.booking_id}
                      type="button"
                      className={`${Styles.listItem} ${active ? Styles.listItemActive : ""}`}
                      onClick={() => openBooking(b.booking_id)}
                    >
                      <Box className={Styles.listTop}>
                        <Typography className={Styles.listName}>
                          {b.booking__customer__customer_name}
                        </Typography>

                        <span
                          className={`${Styles.statusPill} ${
                            s === 0 ? Styles.pending : s === 1 ? Styles.accepted : Styles.rejected
                          }`}
                        >
                          {statusLabel(s)}
                        </span>
                      </Box>

                      <Typography className={Styles.listMeta}>
                        <span className={Styles.metaTag}>📞</span>{" "}
                        {b.booking__customer__customer_contact}
                      </Typography>

                      <Typography className={Styles.listMeta}>
                        <span className={Styles.metaTag}>📅</span>{" "}
                        {b.booking__booking_date}
                      </Typography>

                      <Box className={Styles.listBottom}>
                        <Chip
                          size="small"
                          icon={<ReceiptLongIcon />}
                          label={`#${b.booking_id}`}
                          className={Styles.smallChip}
                        />
                        <span className={Styles.viewHint}>
                          <VisibilityIcon fontSize="small" /> View
                        </span>
                      </Box>
                    </button>
                  );
                })}
              </Box>
            )}
          </Box>

          {/* RIGHT: Details */}
          <Box className={Styles.right}>
            <Box className={Styles.panelHead}>
              <Typography className={Styles.panelTitle}>Cart Details</Typography>

              {selectedRow ? (
                <Chip
                  icon={<ReceiptLongIcon />}
                  label={`Selected: #${selectedRow.booking_id}`}
                  className={Styles.idChip}
                />
              ) : (
                <Chip icon={<InfoIcon />} label="Select a booking" className={Styles.idChip} />
              )}
            </Box>

            {!selectedBookingId ? (
              <Box className={Styles.empty}>
                <Typography sx={{ fontWeight: 900 }}>No booking selected</Typography>
                <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 700 }}>
                  Select a booking from the left list.
                </Typography>
              </Box>
            ) : loadingItems ? (
              <Box className={Styles.loading}>
                <CircularProgress />
                <Typography sx={{ fontWeight: 800, color: "var(--color-text-secondary)" }}>
                  Loading items...
                </Typography>
              </Box>
            ) : (
              <>
                {bookingInfo && (
                  <Box className={Styles.infoGrid}>
                    <Box className={Styles.infoCard}>
                      <Box className={Styles.iconWrap}><PersonIcon /></Box>
                      <Box>
                        <Typography className={Styles.label}>Customer</Typography>
                        <Typography className={Styles.value}>
                          {bookingInfo.customer__customer_name}
                        </Typography>
                      </Box>
                    </Box>

                    <Box className={Styles.infoCard}>
                      <Box className={Styles.iconWrap}><PhoneIcon /></Box>
                      <Box>
                        <Typography className={Styles.label}>Contact</Typography>
                        <Typography className={Styles.value}>
                          {bookingInfo.customer__customer_contact}
                        </Typography>
                      </Box>
                    </Box>

                    <Box className={Styles.infoCard}>
                      <Box className={Styles.iconWrap}><EventIcon /></Box>
                      <Box>
                        <Typography className={Styles.label}>Booking Date</Typography>
                        <Typography className={Styles.value}>
                          {bookingInfo.booking_date}
                        </Typography>
                      </Box>
                    </Box>

                    <Box className={Styles.infoCard}>
                      <Box className={Styles.iconWrap}><InfoIcon /></Box>
                      <Box>
                        <Typography className={Styles.label}>Status</Typography>
                        <Typography className={Styles.value}>
                          {statusLabel(bookingInfo.booking_status)}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                )}

                <Divider className={Styles.divider} />

                {items.length === 0 ? (
                  <Box className={Styles.empty}>
                    <Typography sx={{ fontWeight: 900 }}>No items</Typography>
                    <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 700 }}>
                      This booking has no cart items.
                    </Typography>
                  </Box>
                ) : (
                  <>
                    <Box className={Styles.tableWrap}>
                      <table className={Styles.table}>
                        <thead>
                          <tr>
                            <th>#</th>
                            <th>Product</th>
                            <th>Qty</th>
                            <th>Price</th>
                            <th>Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {items.map((x, i) => {
                            const qty = Number(x.bookingitem_qty) || 0;
                            const price = Number(x.bookingitem_price) || 0;
                            return (
                              <tr key={x.id || i}>
                                <td>{i + 1}</td>
                                <td className={Styles.productCell}>{x.product_name}</td>
                                <td>{qty}</td>
                                <td>₹ {price}</td>
                                <td>₹ {qty * price}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </Box>

                    {/* Sticky total */}
                    <Box className={Styles.totalBar}>
                      <Box>
                        <Typography className={Styles.totalLabel}>Shop Total</Typography>
                        <Typography className={Styles.totalNote}>
                          Includes only items from your shop
                        </Typography>
                      </Box>

                      <Typography className={Styles.totalValue}>₹ {shopTotal}</Typography>
                    </Box>

                   
                  </>
                )}
              </>
            )}
          </Box>
        </Box>
    </Box>
  );
};

export default Booking;