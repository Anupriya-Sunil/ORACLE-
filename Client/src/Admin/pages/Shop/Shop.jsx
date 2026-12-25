// Shop.jsx
import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  TextField,
  Button,
  IconButton,
  Typography,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Alert,
  Snackbar,
  InputAdornment,
  CircularProgress,
  Tooltip,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  MenuItem,
} from "@mui/material";
import {
  Add,
  Delete,
  Search,
  Close,
  ExpandLess,
  GridView,
  TuneRounded,
  Store as ShopIcon,
  Place as PlaceIcon,
  Email as EmailIcon,
  Lock as LockIcon,
  Home as AddressIcon,
  Image as ImageIcon,
  Badge as LicenseIcon,
} from "@mui/icons-material";
import { styled, keyframes } from "@mui/material/styles";

const API = "http://127.0.0.1:8000";

/* ── Animations ── */
const fadeSlideUp = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ── Layout ── */
const PageWrap = styled(Box)(() => ({
  padding: "28px 24px",
  marginTop: 70,
  background: "var(--color-bg)",
  minHeight: "100vh",
  position: "relative",
  "&::before": {
    content: '""',
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(ellipse 80% 50% at 50% -10%, var(--color-primary-light) 0%, transparent 70%)",
    pointerEvents: "none",
    zIndex: 0,
  },
}));

const ContentWrap = styled(Box)(() => ({
  position: "relative",
  zIndex: 1,
  maxWidth: 1200,
  margin: "0 auto",
}));

/* ── Hero ── */
const HeroSection = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  flexWrap: "wrap",
  marginBottom: 28,
  animation: `${fadeSlideUp} 0.5s ease both`,
}));

const TitleGroup = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  gap: 6,
}));

const TitleBadge = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  background: "var(--color-accent-light)",
  border: "1.5px solid var(--color-accent)",
  borderRadius: "100px",
  padding: "3px 12px",
  width: "fit-content",
  marginBottom: 4,
}));

const TitleBadgeText = styled(Typography)(() => ({
  fontSize: "0.72rem",
  fontWeight: 900,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  color: "var(--color-primary-dark)",
}));

const Title = styled(Typography)(() => ({
  fontWeight: 950,
  letterSpacing: "-1px",
  fontSize: "2.1rem",
  lineHeight: 1.1,
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
}));

const SubTitle = styled(Typography)(() => ({
  color: "var(--color-text-secondary)",
  fontWeight: 600,
  fontSize: "0.9rem",
}));

const HeaderActions = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  alignItems: "center",
  flexWrap: "wrap",
}));

/* ── Stat Cards ── */
const StatsRow = styled(Box)(() => ({
  display: "flex",
  gap: 14,
  marginBottom: 22,
  flexWrap: "wrap",
  animation: `${fadeSlideUp} 0.5s 0.1s ease both`,
}));

const StatCard = styled(Paper)(() => ({
  flex: "1 1 180px",
  minWidth: 160,
  padding: "14px 18px",
  borderRadius: "16px",
  background: "var(--color-surface)",
  border: "1px solid var(--color-divider)",
  boxShadow: "var(--shadow-sm)",
  display: "flex",
  alignItems: "center",
  gap: 12,
  transition: "all 0.25s ease",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "var(--shadow-lg)",
    borderColor: "var(--color-primary)",
  },
}));

const StatIconBox = styled(Box)(() => ({
  width: 40,
  height: 40,
  borderRadius: "12px",
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
}));

const StatValue = styled(Typography)(() => ({
  fontWeight: 950,
  fontSize: "1.5rem",
  lineHeight: 1,
  color: "var(--color-text-primary)",
}));

const StatLabel = styled(Typography)(() => ({
  fontWeight: 600,
  fontSize: "0.75rem",
  color: "var(--color-text-secondary)",
  textTransform: "uppercase",
  letterSpacing: "0.8px",
}));

/* ── Buttons ── */
const PrimaryBtn = styled(Button)(() => ({
  borderRadius: "14px",
  fontWeight: 900,
  textTransform: "none",
  padding: "9px 18px",
  fontSize: "0.92rem",
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  color: "var(--color-text-on-primary)",
  boxShadow: "var(--shadow-primary)",
  letterSpacing: "-0.2px",
  transition: "all 0.22s ease",
  "&:hover": {
    background:
      "linear-gradient(135deg, var(--color-primary-hover) 0%, var(--color-secondary-hover) 100%)",
    transform: "translateY(-2px)",
    boxShadow: "0 12px 28px rgba(255, 107, 53, 0.32)",
  },
  "&:active": { transform: "translateY(0)" },
}));

const GhostBtn = styled(Button)(() => ({
  borderRadius: "14px",
  fontWeight: 900,
  textTransform: "none",
  padding: "9px 18px",
  fontSize: "0.92rem",
  letterSpacing: "-0.2px",
}));

/* ── Form Panel ── */
const FormPanel = styled(Paper)(() => ({
  borderRadius: "20px",
  background: "var(--color-surface)",
  border: "1.5px solid var(--color-divider)",
  boxShadow: "var(--shadow-lg)",
  overflow: "hidden",
  marginBottom: 20,
  animation: `${fadeSlideUp} 0.3s ease both`,
}));

const FormHeader = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "16px 20px",
  background:
    "linear-gradient(135deg, var(--color-primary-light) 0%, var(--color-accent-light) 100%)",
  borderBottom: "1px solid var(--color-divider)",
}));

/* ✅ PERFECT GRID */
const FormBody = styled(Box)(() => ({
  padding: "20px",
  display: "grid",
  gap: 12,
  gridTemplateColumns: "repeat(4, 1fr)",
  "@media (max-width: 900px)": { gridTemplateColumns: "repeat(2, 1fr)" },
  "@media (max-width: 600px)": { gridTemplateColumns: "1fr" },
}));

const StyledInput = styled(TextField)(() => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "14px",
    background: "var(--color-bg)",
    fontSize: "0.95rem",
    fontWeight: 750,
    transition: "all 0.22s ease",
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "var(--color-primary)" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--color-input-focus)",
      borderWidth: "2px",
    },
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--color-input-border)",
    borderWidth: "1.5px",
    transition: "all 0.22s ease",
  },
  "& .MuiInputLabel-root": {
    fontWeight: 800,
    color: "var(--color-text-secondary)",
    "&.Mui-focused": { color: "var(--color-primary)" },
  },
  "& input": { color: "var(--color-text-primary)" },
  "& textarea": { color: "var(--color-text-primary)" },
}));

/* ✅ File picker same height like input */
const FilePickerBox = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  alignItems: "center",
  padding: "10px 12px",
  borderRadius: "14px",
  background: "var(--color-bg)",
  border: "1.5px solid var(--color-input-border)",
  minHeight: 46,
  transition: "all 0.22s ease",
  "&:hover": { borderColor: "var(--color-primary)" },
}));

/* ── Search ── */
const SearchWrap = styled(Box)(() => ({
  display: "flex",
  gap: 10,
  marginBottom: 16,
  animation: `${fadeSlideUp} 0.5s 0.2s ease both`,
}));

const SearchField = styled(TextField)(() => ({
  flex: 1,
  "& .MuiOutlinedInput-root": {
    borderRadius: "16px",
    background: "var(--color-surface)",
    fontSize: "0.95rem",
    fontWeight: 700,
    minHeight: 46,
    boxShadow: "var(--shadow-sm)",
    transition: "all 0.22s ease",
    "&:hover": { boxShadow: "var(--shadow-md)" },
    "&.Mui-focused": {
      boxShadow: "0 0 0 3px var(--color-primary-light), var(--shadow-md)",
    },
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "var(--color-primary)" },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "var(--color-input-focus)",
      borderWidth: "2px",
    },
  },
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: "var(--color-input-border)",
    borderWidth: "1.5px",
  },
  "& input": { color: "var(--color-text-primary)" },
}));

/* ── Table ── */
const TableWrap = styled(Paper)(() => ({
  background: "var(--color-surface)",
  borderRadius: "20px",
  boxShadow: "var(--shadow-xl)",
  overflow: "hidden",
  border: "1px solid var(--color-divider)",
  animation: `${fadeSlideUp} 0.5s 0.3s ease both`,
}));

const TableToolbar = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "14px 18px",
  borderBottom: "1px solid var(--color-divider)",
  background: "var(--color-surface)",
}));

const StyledTableHead = styled(TableHead)(() => ({
  "& tr": {
    background:
      "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  },
  "& th": {
    color: "var(--color-text-on-primary)",
    fontWeight: 900,
    fontSize: "0.78rem",
    letterSpacing: "1px",
    textTransform: "uppercase",
    padding: "14px 18px",
    borderBottom: "none",
    whiteSpace: "nowrap",
  },
}));

const StyledRow = styled(TableRow)(({ idx }) => ({
  background: idx % 2 === 0 ? "transparent" : "var(--color-bg)",
  transition: "all 0.2s ease",
  "&:hover": {
    background: "var(--color-primary-light)",
    "& td": { borderColor: "transparent" },
  },
  "&:last-child td": { borderBottom: "none" },
}));

const Cell = styled(TableCell)(() => ({
  padding: "12px 18px",
  fontSize: "0.92rem",
  color: "var(--color-text-primary)",
  borderBottom: "1px solid var(--color-divider)",
  verticalAlign: "middle",
}));

const IDPill = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  minWidth: 36,
  height: 28,
  borderRadius: "8px",
  background:
    "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
  color: "var(--color-text-on-primary)",
  fontWeight: 900,
  fontSize: "0.78rem",
  padding: "0 10px",
}));

const BadgePill = styled(Box)(() => ({
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: "var(--color-primary-light)",
  border: "1.5px solid var(--color-primary)",
  borderRadius: "12px",
  padding: "6px 14px",
  fontWeight: 850,
  fontSize: "0.9rem",
  color: "var(--color-primary-dark)",
  transition: "all 0.2s ease",
  maxWidth: "100%",
  "& span": {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  "&:hover": {
    background: "var(--color-accent-light)",
    boxShadow: "var(--shadow-primary)",
  },
}));

const ActionBtn = styled(IconButton)(({ variant }) => {
  const isDelete = variant === "delete";
  return {
    width: 36,
    height: 36,
    borderRadius: "10px",
    background: isDelete ? "var(--color-error-light)" : "var(--color-success-light)",
    color: isDelete ? "var(--color-error)" : "var(--color-success)",
    border: `1.5px solid ${isDelete ? "var(--color-error)" : "var(--color-success)"}`,
    opacity: 0.85,
    transition: "all 0.2s ease",
    "&:hover": {
      opacity: 1,
      transform: "translateY(-2px)",
      boxShadow: isDelete
        ? "0 6px 16px rgba(220,53,69,0.25)"
        : "0 6px 16px rgba(40,167,69,0.25)",
    },
  };
});

const EmptyState = styled(Box)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  padding: "60px 24px",
  gap: 12,
}));

const EmptyIconRing = styled(Box)(() => ({
  width: 72,
  height: 72,
  borderRadius: "50%",
  background: "var(--color-primary-light)",
  border: "2px dashed var(--color-primary)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: 4,
}));

const PhotoThumb = styled("img")(() => ({
  width: 84,
  height: 56,
  objectFit: "cover",
  borderRadius: 12,
  border: "1px solid var(--color-divider)",
  boxShadow: "var(--shadow-sm)",
}));

/* ── Shop Component ── */
const Shop = () => {
  const [shopName, setShopName] = useState("");
  const [shopEmail, setShopEmail] = useState("");
  const [shopPassword, setShopPassword] = useState("");
  const [shopLocation, setShopLocation] = useState("");
  const [shopPhoto, setShopPhoto] = useState(null);
  const [shopLicense, setShopLicense] = useState(null);
  const [placeId, setPlaceId] = useState("");

  const [places, setPlaces] = useState([]);
  const [shops, setShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [shopToDelete, setShopToDelete] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    loadMeta();
    loadShops();
  }, []);

  useEffect(() => setPage(0), [searchTerm]);

  const showSnackbar = (message, severity = "success") =>
    setSnackbar({ open: true, message, severity });

  const handleCloseSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));

  const loadMeta = () => {
    axios
      .get(`${API}/Place/`)
      .then((r) => setPlaces(r.data?.placedata || []))
      .catch(() => showSnackbar("Failed to load places", "error"));
  };

  const loadShops = () => {
    setLoading(true);
    axios
      .get(`${API}/Shop/`)
      .then((r) => setShops(r.data?.shopdata || []))
      .catch(() => showSnackbar("Failed to load shops", "error"))
      .finally(() => setLoading(false));
  };

  const resetForm = () => {
    setShopName("");
    setShopEmail("");
    setShopPassword("");
    setShopLocation("");
    setShopPhoto(null);
    setShopLicense(null);
    setPlaceId("");
    setShowForm(false);
  };

  const validate = () => {
    if (!shopName.trim()) return "Please enter shop name";
    if (!shopEmail.trim()) return "Please enter shop email";
    if (!shopPassword.trim()) return "Please enter shop password";
    if (!shopLocation.trim()) return "Please enter shop location/address";
    if (!shopPhoto) return "Please select shop photo";
    if (!shopLicense) return "Please select shop license";
    if (!placeId) return "Please select a place";
    return null;
  };

  const handleSubmit = () => {
    const err = validate();
    if (err) return showSnackbar(err, "error");

    const Fdata = new FormData();
    Fdata.append("name", shopName);
    Fdata.append("email", shopEmail);
    Fdata.append("password", shopPassword);
    Fdata.append("address", shopLocation);
    Fdata.append("photo", shopPhoto);
    Fdata.append("license", shopLicense);
    Fdata.append("place_id", placeId);

    axios
      .post(`${API}/Shop/`, Fdata, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        showSnackbar("Shop created successfully!");
        resetForm();
        loadShops();
      })
      .catch(() => showSnackbar("Failed to create shop", "error"));
  };

  const handleDelete = (s) => {
    setShopToDelete(s);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = () => {
    if (!shopToDelete) return;

    axios
      .delete(`${API}/Deleteshop/${shopToDelete.id}`)
      .then(() => {
        showSnackbar("Shop deleted successfully!");
        loadShops();
      })
      .catch(() => showSnackbar("Failed to delete shop", "error"))
      .finally(() => {
        setOpenDeleteDialog(false);
        setShopToDelete(null);
      });
  };

  const filteredShops = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return shops;
    return shops.filter((s) => {
      const n = (s.shop_name || "").toLowerCase();
      const e = (s.shop_email || "").toLowerCase();
      const l = (s.shop_location || "").toLowerCase();
      const p = (s.place_name || "").toLowerCase();
      return n.includes(term) || e.includes(term) || l.includes(term) || p.includes(term);
    });
  }, [shops, searchTerm]);

  const paginatedShops = useMemo(
    () => filteredShops.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage),
    [filteredShops, page, rowsPerPage]
  );

  return (
    <PageWrap>
      <ContentWrap>
        {/* ── Hero ── */}
        <HeroSection>
          <TitleGroup>
            <TitleBadge>
              <GridView sx={{ fontSize: "0.75rem", color: "var(--color-primary)" }} />
              <TitleBadgeText>Administration</TitleBadgeText>
            </TitleBadge>
            <Title>Shop Management</Title>
            <SubTitle>Create and manage shops with photo & license</SubTitle>
          </TitleGroup>

          <HeaderActions>
            <PrimaryBtn
              startIcon={showForm ? <ExpandLess /> : <Add />}
              onClick={() => setShowForm((s) => !s)}
            >
              {showForm ? "Hide Form" : "Add Shop"}
            </PrimaryBtn>
          </HeaderActions>
        </HeroSection>

        {/* ── Stats ── */}
        <StatsRow>
          <StatCard>
            <StatIconBox>
              <ShopIcon sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{shops.length}</StatValue>
              <StatLabel>Total Shops</StatLabel>
            </Box>
          </StatCard>

          <StatCard>
            <StatIconBox
              sx={{ background: "linear-gradient(135deg, var(--color-success) 0%, #20c997 100%)" }}
            >
              <Search sx={{ color: "var(--color-text-on-primary)", fontSize: "1.2rem" }} />
            </StatIconBox>
            <Box>
              <StatValue>{filteredShops.length}</StatValue>
              <StatLabel>Showing</StatLabel>
            </Box>
          </StatCard>
        </StatsRow>

        {/* ── Form ── */}
        <Collapse in={showForm} timeout={300}>
          <FormPanel>
            <FormHeader>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    borderRadius: "10px",
                    background:
                      "linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Add sx={{ color: "var(--color-text-on-primary)", fontSize: "1rem" }} />
                </Box>
                <Typography sx={{ fontWeight: 900, color: "var(--color-text-primary)", fontSize: "1rem" }}>
                  Create New Shop
                </Typography>
                <Chip
                  label="New"
                  size="small"
                  sx={{
                    height: 22,
                    fontSize: "0.7rem",
                    fontWeight: 900,
                    background: "var(--color-primary-light)",
                    color: "var(--color-primary)",
                    border: "1px solid var(--color-primary)",
                  }}
                />
              </Box>

              <IconButton
                size="small"
                onClick={resetForm}
                sx={{
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-divider)",
                  "&:hover": { background: "var(--color-error-light)", color: "var(--color-error)" },
                }}
              >
                <Close fontSize="small" />
              </IconButton>
            </FormHeader>

            <FormBody>
              <StyledInput
                sx={{ gridColumn: "span 1" }}
                size="small"
                label="Shop Name"
                value={shopName}
                onChange={(e) => setShopName(e.target.value)}
                placeholder="Enter shop name..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <ShopIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                sx={{ gridColumn: "span 1" }}
                size="small"
                label="Email"
                value={shopEmail}
                onChange={(e) => setShopEmail(e.target.value)}
                placeholder="Enter shop email..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                sx={{ gridColumn: "span 1" }}
                size="small"
                label="Password"
                value={shopPassword}
                onChange={(e) => setShopPassword(e.target.value)}
                placeholder="Enter shop password..."
                type="password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                sx={{ gridColumn: { xs: "span 1", md: "span 2" } }}
                size="small"
                label="Location / Address"
                value={shopLocation}
                onChange={(e) => setShopLocation(e.target.value)}
                placeholder="Enter shop address..."
                multiline
                minRows={2}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AddressIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              />

              <StyledInput
                sx={{ gridColumn: "span 1" }}
                size="small"
                select
                label="Place"
                value={placeId}
                onChange={(e) => setPlaceId(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PlaceIcon sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
                    </InputAdornment>
                  ),
                }}
              >
                <MenuItem value="">---- select your Place ----</MenuItem>
                {places.map((p) => (
                  <MenuItem key={p.id} value={p.id}>
                    {p.place_name}
                  </MenuItem>
                ))}
              </StyledInput>

              {/* Photo */}
              <Box sx={{ gridColumn: "span 1" }}>
                <Typography sx={{ fontWeight: 800, fontSize: "0.78rem", color: "var(--color-text-secondary)", mb: 0.6 }}>
                  Shop Photo
                </Typography>
                <FilePickerBox>
                  <ImageIcon sx={{ color: "var(--color-primary)" }} />
                  <Typography
                    sx={{
                      flex: 1,
                      fontWeight: 800,
                      color: shopPhoto ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      fontSize: "0.92rem",
                    }}
                    title={shopPhoto?.name}
                  >
                    {shopPhoto?.name || "Choose an image..."}
                  </Typography>

                  <Button component="label" variant="outlined" sx={{ borderRadius: "12px", fontWeight: 900, textTransform: "none", borderWidth: "1.5px", whiteSpace: "nowrap" }}>
                    Browse
                    <input hidden type="file" accept="image/*" onChange={(e) => setShopPhoto(e.target.files?.[0] || null)} />
                  </Button>
                </FilePickerBox>
              </Box>

              {/* License */}
              <Box sx={{ gridColumn: "span 1" }}>
                <Typography sx={{ fontWeight: 800, fontSize: "0.78rem", color: "var(--color-text-secondary)", mb: 0.6 }}>
                  Shop License
                </Typography>
                <FilePickerBox>
                  <LicenseIcon sx={{ color: "var(--color-primary)" }} />
                  <Typography
                    sx={{
                      flex: 1,
                      fontWeight: 800,
                      color: shopLicense ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                      fontSize: "0.92rem",
                    }}
                    title={shopLicense?.name}
                  >
                    {shopLicense?.name || "Choose a license..."}
                  </Typography>

                  <Button component="label" variant="outlined" sx={{ borderRadius: "12px", fontWeight: 900, textTransform: "none", borderWidth: "1.5px", whiteSpace: "nowrap" }}>
                    Browse
                    <input hidden type="file" accept="image/*" onChange={(e) => setShopLicense(e.target.files?.[0] || null)} />
                  </Button>
                </FilePickerBox>
              </Box>

              {/* Buttons row */}
              <Box
                sx={{
                  gridColumn: { xs: "span 1", md: "span 4" },
                  display: "flex",
                  gap: 1,
                  justifyContent: "flex-end",
                  flexWrap: "wrap",
                  mt: 1,
                }}
              >
                <PrimaryBtn onClick={handleSubmit} startIcon={<Add />} sx={{ minWidth: 160 }}>
                  Save Shop
                </PrimaryBtn>

                <GhostBtn
                  variant="outlined"
                  onClick={resetForm}
                  startIcon={<Close />}
                  sx={{
                    minWidth: 130,
                    borderColor: "var(--color-error)",
                    borderWidth: "1.5px",
                    color: "var(--color-error)",
                    "&:hover": { borderColor: "var(--color-error)", background: "var(--color-error-light)" },
                  }}
                >
                  Clear
                </GhostBtn>
              </Box>
            </FormBody>
          </FormPanel>
        </Collapse>

        {/* ── Search ── */}
        <SearchWrap>
          <SearchField
            placeholder="Search by shop / email / location / place..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search sx={{ color: "var(--color-primary)", fontSize: "1.2rem" }} />
                </InputAdornment>
              ),
              endAdornment: searchTerm && (
                <InputAdornment position="end">
                  <IconButton size="small" onClick={() => setSearchTerm("")} sx={{ color: "var(--color-text-secondary)" }}>
                    <Close fontSize="small" />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </SearchWrap>

        {/* ── Table ── */}
        <TableWrap>
          <TableToolbar>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <TuneRounded sx={{ color: "var(--color-primary)", fontSize: "1.1rem" }} />
              <Typography sx={{ fontWeight: 900, fontSize: "0.88rem", color: "var(--color-text-secondary)", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                Shop Records
              </Typography>
            </Box>

            <Chip
              label={`${filteredShops.length} of ${shops.length}`}
              size="small"
              sx={{
                height: 26,
                fontWeight: 900,
                fontSize: "0.78rem",
                background: "var(--color-primary-light)",
                color: "var(--color-primary-dark)",
                border: "1.5px solid var(--color-primary)",
              }}
            />
          </TableToolbar>

          {loading ? (
            <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 9, gap: 2 }}>
              <Box sx={{ position: "relative" }}>
                <CircularProgress size={56} thickness={3} sx={{ color: "var(--color-primary)", "& .MuiCircularProgress-circle": { strokeLinecap: "round" } }} />
                <Box sx={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <ShopIcon sx={{ fontSize: "1.2rem", color: "var(--color-primary)" }} />
                </Box>
              </Box>
              <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 800, fontSize: "0.92rem" }}>
                Loading shops...
              </Typography>
            </Box>
          ) : (
            <>
              <TableContainer sx={{ overflowX: "auto" }}>
                <Table sx={{ width: "100%", minWidth: 1100 }}>
                  <StyledTableHead>
                    <TableRow>
                      <TableCell sx={{ width: 80 }} align="center">#</TableCell>
                      <TableCell sx={{ width: 220 }}>Shop</TableCell>
                      <TableCell sx={{ width: 240 }}>Email</TableCell>
                      <TableCell sx={{ width: 180 }}>Place</TableCell>
                      <TableCell sx={{ width: 140 }} align="center">Photo</TableCell>
                      <TableCell sx={{ width: 140 }} align="center">License</TableCell>
                      <TableCell sx={{ width: 140 }} align="center">Action</TableCell>
                    </TableRow>
                  </StyledTableHead>

                  <TableBody>
                    {paginatedShops.length === 0 ? (
                      <TableRow>
                        <Cell colSpan={7}>
                          <EmptyState>
                            <EmptyIconRing>
                              <ShopIcon sx={{ fontSize: "2rem", color: "var(--color-primary)" }} />
                            </EmptyIconRing>
                            <Typography sx={{ fontWeight: 900, color: "var(--color-text-primary)", fontSize: "1rem" }}>
                              No shops found
                            </Typography>
                            <Typography sx={{ color: "var(--color-text-secondary)", fontSize: "0.88rem" }}>
                              {searchTerm ? `No results for "${searchTerm}"` : "Click 'Add Shop' to get started."}
                            </Typography>
                            {searchTerm && (
                              <GhostBtn size="small" onClick={() => setSearchTerm("")} startIcon={<Close />} sx={{ color: "var(--color-primary)", mt: 1 }}>
                                Clear Search
                              </GhostBtn>
                            )}
                          </EmptyState>
                        </Cell>
                      </TableRow>
                    ) : (
                      paginatedShops.map((s, index) => (
                        <StyledRow key={s.id} idx={index}>
                          <Cell align="center">
                            <IDPill>{page * rowsPerPage + index + 1}</IDPill>
                          </Cell>

                          <Cell>
                            <BadgePill title={s.shop_name}>
                              <ShopIcon sx={{ fontSize: "1rem", color: "var(--color-primary)" }} />
                              <span>{s.shop_name}</span>
                            </BadgePill>
                          </Cell>

                          <Cell>
                            <Typography sx={{ fontWeight: 800, color: "var(--color-text-primary)" }}>
                              {s.shop_email || "—"}
                            </Typography>
                            <Typography sx={{ fontWeight: 700, color: "var(--color-text-secondary)", fontSize: "0.82rem" }}>
                              {s.shop_location || "—"}
                            </Typography>
                          </Cell>

                          <Cell>
                            <BadgePill title={s.place_name || ""}>
                              <PlaceIcon sx={{ fontSize: "1rem", color: "var(--color-primary)" }} />
                              <span>{s.place_name || "—"}</span>
                            </BadgePill>
                          </Cell>

                          <Cell align="center">
                            {s.shop_photo ? (
                              <Tooltip title="View photo" arrow>
                                <Box component="a" href={`${API}/${s.shop_photo}`} target="_blank" rel="noreferrer" sx={{ display: "inline-flex" }}>
                                  <PhotoThumb src={`${API}/${s.shop_photo}`} alt={s.shop_name} />
                                </Box>
                              </Tooltip>
                            ) : (
                              <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 800, fontSize: "0.85rem" }}>—</Typography>
                            )}
                          </Cell>

                          <Cell align="center">
                            {s.shop_license ? (
                              <Tooltip title="View license" arrow>
                                <Box component="a" href={`${API}/${s.shop_license}`} target="_blank" rel="noreferrer" sx={{ display: "inline-flex" }}>
                                  <PhotoThumb src={`${API}/${s.shop_license}`} alt="License" />
                                </Box>
                              </Tooltip>
                            ) : (
                              <Typography sx={{ color: "var(--color-text-secondary)", fontWeight: 800, fontSize: "0.85rem" }}>—</Typography>
                            )}
                          </Cell>

                          <Cell align="center">
                            <Tooltip title="Delete Shop" arrow>
                              <ActionBtn variant="delete" onClick={() => handleDelete(s)}>
                                <Delete sx={{ fontSize: "0.95rem" }} />
                              </ActionBtn>
                            </Tooltip>
                          </Cell>
                        </StyledRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </TableContainer>

              <Box sx={{ borderTop: "1px solid var(--color-divider)", background: "var(--color-surface-elevated)" }}>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25, 50]}
                  component="div"
                  count={filteredShops.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={(e, newPage) => setPage(newPage)}
                  onRowsPerPageChange={(e) => {
                    setRowsPerPage(parseInt(e.target.value, 10));
                    setPage(0);
                  }}
                  sx={{
                    "& .MuiTablePagination-toolbar": { padding: "8px 16px" },
                    "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                      fontWeight: 800,
                      color: "var(--color-text-secondary)",
                      fontSize: "0.85rem",
                    },
                    "& .MuiTablePagination-select": {
                      fontWeight: 900,
                      color: "var(--color-primary)",
                      borderRadius: "10px",
                      background: "var(--color-primary-light)",
                      padding: "4px 8px",
                    },
                    "& .MuiIconButton-root": {
                      color: "var(--color-primary)",
                      borderRadius: "10px",
                      "&:hover": { background: "var(--color-primary-light)" },
                    },
                  }}
                />
              </Box>
            </>
          )}
        </TableWrap>
      </ContentWrap>

      {/* ── Delete Dialog ── */}
      <Dialog
        open={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        PaperProps={{
          sx: {
            background: "var(--color-surface)",
            borderRadius: "20px",
            minWidth: { xs: "90vw", sm: "420px" },
            boxShadow: "var(--shadow-xl)",
            border: "1.5px solid var(--color-error-light)",
            overflow: "hidden",
          },
        }}
      >
        <Box
          sx={{
            background: "var(--color-error-light)",
            padding: "20px 24px 16px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            borderBottom: "1px solid var(--color-error)",
          }}
        >
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              background: "var(--color-error)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Delete sx={{ color: "#fff", fontSize: "1.2rem" }} />
          </Box>
          <DialogTitle sx={{ p: 0, fontWeight: 950, fontSize: "1.15rem", color: "var(--color-error)" }}>
            Delete Shop
          </DialogTitle>
        </Box>

        <DialogContent sx={{ pt: 2.5, pb: 1 }}>
          <DialogContentText sx={{ color: "var(--color-text-secondary)", fontSize: "0.95rem", lineHeight: 1.7, fontWeight: 600 }}>
            Are you sure you want to delete{" "}
            <strong style={{ color: "var(--color-error)", fontWeight: 950 }}>
              "{shopToDelete?.shop_name}"
            </strong>
            ? This action is permanent and cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ p: 2, gap: 8 }}>
          <GhostBtn
            onClick={() => setOpenDeleteDialog(false)}
            sx={{ color: "var(--color-text-secondary)", "&:hover": { background: "var(--color-divider)" } }}
          >
            Cancel
          </GhostBtn>
          <PrimaryBtn
            onClick={confirmDelete}
            startIcon={<Delete />}
            sx={{
              background: "linear-gradient(135deg, var(--color-error) 0%, #c82333 100%)",
              boxShadow: "0 6px 18px rgba(220,53,69,0.28)",
              "&:hover": { boxShadow: "0 10px 24px rgba(220,53,69,0.38)" },
            }}
          >
            Delete Shop
          </PrimaryBtn>
        </DialogActions>
      </Dialog>

      {/* ── Snackbar ── */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{
            borderRadius: "14px",
            fontWeight: 900,
            fontSize: "0.92rem",
            boxShadow: "var(--shadow-xl)",
            minWidth: "280px",
            padding: "10px 16px",
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </PageWrap>
  );
};

export default Shop;